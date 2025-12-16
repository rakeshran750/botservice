import express from "express";
import { model } from "../config/llmConfig.js";
import { SystemMessage, HumanMessage } from "@langchain/core/messages";

const router = express.Router();

const SYSTEM_PROMPT = "You are a helpful assistant. Answer clearly and simply.";

router.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) {
      return res.status(400).json({ error: "question is required" });
    }

    const response = await model.invoke([
      new SystemMessage(SYSTEM_PROMPT),
      new HumanMessage(question),
    ]);

    res.json({ answer: response.content });
  } catch (err) {
    console.error("Bot Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});



export default router;