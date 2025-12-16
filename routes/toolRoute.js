import express from "express";
import { z } from "zod";
import { tool } from "@langchain/core/tools";
import { HumanMessage, SystemMessage, ToolMessage } from "@langchain/core/messages";

import { schoolData } from "../data/schoolData.js";
import { model } from "../config/llmConfig.js";

const router = express.Router();

/**
 * Tool input schema
 */
const QuerySchema = z.object({
  entity: z.enum(["student", "teacher"]),
  metric: z.enum(["count", "list", "info"]),
  filters: z
    .object({
      class: z.string().optional(),   // "10th"
      subject: z.string().optional(), // "Math"
      name: z.string().optional(),    // optional if you want search by name
    })
    .optional(),
});

/**
 * Tool: query_school_data (NOT DB, just array filtering)
 */
const querySchoolDataTool = tool(
  async (input) => {
    const { entity, metric, filters } = QuerySchema.parse(input);

    const list = entity === "student" ? schoolData.students : schoolData.teachers;

    let filtered = list;

    // Student filters
    if (entity === "student" && filters?.class) {
      filtered = filtered.filter((s) => s.class === filters.class);
    }

    // Teacher filters
    if (entity === "teacher" && filters?.subject) {
      filtered = filtered.filter(
        (t) => (t.subject || "").toLowerCase() === filters.subject.toLowerCase()
      );
    }

    // Common filter (optional)
    if (filters?.name) {
      const n = filters.name.toLowerCase();
      filtered = filtered.filter((x) => (x.name || "").toLowerCase().includes(n));
    }

    // ✅ Count
    if (metric === "count") {
      return { value: filtered.length, entity, metric, filters: filters || {} };
    }

    // ✅ List names
    if (metric === "list") {
      return {
        value: filtered.map((x) => x.name).filter(Boolean),
        entity,
        metric,
        filters: filters || {},
      };
    }

    // ✅ Full info (returns objects)
    if (metric === "info") {
      return {
        value: filtered,
        entity,
        metric,
        filters: filters || {},
      };
    }

    return { error: "Unsupported metric" };
  },
  {
    name: "query_school_data",
    description:
      "Query in-memory schoolData. Metrics: count (number), list (names), info (full records). Filters: class (students), subject (teachers), name (both).",
    schema: QuerySchema,
  }
);


/**
 * IMPORTANT: bind tools to model
 * Otherwise model will not actually call tools.
 */
const queryModel = model.bindTools([querySchoolDataTool]);

const SYSTEM_PROMPT = `
You are a school assistant connected to structured school data.

Your rules:
1. If the user asks ANY question related to students or teachers, you MUST use the tool "query_school_data".
2. Supported intents:
   - Count students or teachers
   - List students (return names)
   - List teachers (return names)
3. Always decide the intent and call the tool with correct arguments.
4. Never answer from your own knowledge.

Data rules:
- "class 10", "10th class", "class ten" → "10th"
- Subjects should be lowercase (example: "math")

Response rules:
- If user asks for count → respond with the number.
- If user asks for a list → respond with names only, comma-separated.
- Keep answers short and clear.

Examples:
User: "How many students?"
→ call tool: { "entity":"student","metric":"count" }

User: "Students of class 10th"
→ call tool: { "entity":"student","metric":"list","filters":{"class":"10th"} }

User: "List all teachers"
→ call tool: { "entity":"teacher","metric":"list" }

User: "How many teachers teach math?"
→ call tool: { "entity":"teacher","metric":"count","filters":{"subject":"math"} }
`;


/**
 * POST /api/bot/ask
 * body: { "question": "total student of class 10th" }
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

    // If no tool call, direct answer
    if (!toolCalls.length) {
      return res.json({ answer: first.content || "", tool_calls: [] });
    }

    // 2) Execute tool call(s)
    const toolMessages = [];

    for (const tc of toolCalls) {
      const toolName = tc?.function?.name;
      const argsStr = tc?.function?.arguments || "{}";
      const args = JSON.parse(argsStr);

      if (toolName !== "query_school_data") {
        throw new Error(`Unknown tool: ${toolName}`);
      }

      const toolResult = await querySchoolDataTool.invoke(args);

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
      first, // the tool-call message
      ...toolMessages,
    ]);

    return res.json({
      answer: final.content || "",
      tool_calls: toolCalls,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: e.message });
  }
});

export default router;