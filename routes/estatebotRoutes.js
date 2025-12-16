import express from "express";
import { z } from "zod";
import { tool } from "@langchain/core/tools";
import { HumanMessage, SystemMessage, ToolMessage } from "@langchain/core/messages";

import { model } from "../config/llmConfig.js"; // must export a ChatOpenAI model instance
import PropertyModel from "../models/PropertyModel.js"; // adjust path if needed

const router = express.Router();

/**
 * Helpers
 */
function normalizeLocation(raw = "") {
  const s = String(raw || "").trim().toLowerCase();

  // simple typo fixes (add more if you want)
  const map = {
    nodia: "Noida",
    noida: "Noida",
    gurgoan: "Gurgaon",
    gurgaon: "Gurgaon",
    delhi: "Delhi",
    "new delhi": "New Delhi",
  };

  return map[s] || raw;
}

function normalizeBhk(raw = "") {
  // turn "3 bhk", "3BHK", "3 bhk flat" => "3bhk" (we’ll regex match anyway)
  const s = String(raw || "").toLowerCase();
  const m = s.match(/(\d+)\s*bhk/i);
  if (m?.[1]) return `${m[1]}bhk`;
  // allow "studio" etc. later
  return raw;
}

/**
 * Tool input schema
 */
const PropertyQuerySchema = z.object({
  metric: z.enum(["list", "count", "info"]),
  filters: z
    .object({
      location: z.string().optional(),     // "Noida"
      bhk: z.string().optional(),          // "3bhk" or "3BHK"
      projectName: z.string().optional(),  // optional
      amenity: z.string().optional(),      // optional
      nearby: z.string().optional(),       // optional
    })
    .optional(),
  limit: z.number().int().min(1).max(20).optional(),
});

/**
 * Tool: query_properties (Mongo/Mongoose)
 * - location -> projectLocation (regex)
 * - bhk -> pricing.type (elemMatch regex)
 */
const queryPropertiesTool = tool(
  async (input) => {
    const { metric, filters, limit } = PropertyQuerySchema.parse(input);

    const q = {};

    // Location
    if (filters?.location) {
      const loc = normalizeLocation(filters.location);
      q.projectLocation = { $regex: loc, $options: "i" };
    }

    // BHK (stored inside pricing[].type)
    if (filters?.bhk) {
      const bhk = normalizeBhk(filters.bhk);
      q.pricing = { $elemMatch: { type: { $regex: bhk, $options: "i" } } };
    }

    // Project Name
    if (filters?.projectName) {
      q.projectName = { $regex: filters.projectName, $options: "i" };
    }

    // Amenities contains
    if (filters?.amenity) {
      q.amenities = { $in: [new RegExp(filters.amenity, "i")] };
    }

    // Nearby contains
    if (filters?.nearby) {
      q.nearby = { $in: [new RegExp(filters.nearby, "i")] };
    }

    // COUNT
    if (metric === "count") {
      const value = await PropertyModel.countDocuments(q);
      return { metric, value, filters: filters || {} };
    }

    // LIST (summary fields)
    if (metric === "list") {
      const docs = await PropertyModel.find(q)
        .select("projectName projectLocation slug mapLink pricing photos amenities nearby")
        .limit(limit || 5)
        .lean();

      return { metric, value: docs, filters: filters || {}, limit: limit || 5 };
    }

    // INFO (full docs)
    if (metric === "info") {
      const docs = await PropertyModel.find(q).limit(limit || 3).lean();
      return { metric, value: docs, filters: filters || {}, limit: limit || 3 };
    }

    return { error: "Unsupported metric" };
  },
  {
    name: "query_properties",
    description:
      "Query property listings using MongoDB. Filters: location (projectLocation), bhk (pricing.type), projectName, amenity, nearby. Metrics: count, list, info.",
    schema: PropertyQuerySchema,
  }
);

/**
 * Bind tools to model (IMPORTANT)
 */
const queryModel = model.bindTools([queryPropertiesTool]);

/**
 * System prompt
 */
const SYSTEM_PROMPT = `
You are an Estate Assistant that answers ONLY using the tool "query_properties".

Rules:
- For ANY real-estate/property question, you MUST call "query_properties".
- Choose metric:
  - "how many" => metric="count"
  - "show/list properties" => metric="list"
  - "full details/info" => metric="info"
- Normalize typos:
  - "nodia" => "Noida"
  - "gurgoan" => "Gurgaon"
- Normalize BHK:
  - "3 bhk", "3BHK", "3 bhk flat" => bhk="3bhk" (tool uses regex matching)


- Output:
  - If results are found, return up to 5 results using Tailwind-compatible HTML product card layout.
  - Each card must include:
    - Project name (title)
    - Project location
    - Matching BHK pricing (if available)
    - A clickable link to the project (slug)
    - A map link (if available)
    - An image at the top (if available)
  - Return all results as small, responsive product-style cards using Tailwind CSS utility classes.
  - Keep each card compact, clean, and vertically stacked with spacing between cards.
  - Do not add any extra explanations or text outside the HTML.
  - Return full response as raw HTML. No markdown.
`;

/**
 * POST /api/estate/ask
 * body: { question: "show property in nodia location of 3 bhk" }
 */
router.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: "question is required" });

    // 1) First call: model decides tool call
    const first = await queryModel.invoke([
      new SystemMessage(SYSTEM_PROMPT),
      new HumanMessage(question),
    ]);

    const toolCalls = first?.additional_kwargs?.tool_calls || [];

    // If no tool call, return direct content (fallback)
    if (!toolCalls.length) {
      return res.json({ answer: first.content || "", tool_calls: [] });
    }

    // 2) Execute tool call(s)
    const toolMessages = [];
    for (const tc of toolCalls) {
      const toolName = tc?.function?.name;
      const argsStr = tc?.function?.arguments || "{}";
      const args = JSON.parse(argsStr);

      if (toolName !== "query_properties") {
        throw new Error(`Unknown tool: ${toolName}`);
      }

      const toolResult = await queryPropertiesTool.invoke(args);

      toolMessages.push(
        new ToolMessage({
          tool_call_id: tc.id,
          content: JSON.stringify(toolResult),
        })
      );
    }

    // 3) Second call: model writes final answer using tool output
    const final = await queryModel.invoke([
      new SystemMessage(SYSTEM_PROMPT),
      new HumanMessage(question),
      first, // tool-call message
      ...toolMessages,
    ]);

    return res.json({
      answer: final.content || "",
      tool_calls: toolCalls,
    });
  } catch (e) {
    console.error("❌ estatebotRoutes error:", e);
    return res.status(500).json({ error: e.message || "Server error" });
  }
});

export default router;
