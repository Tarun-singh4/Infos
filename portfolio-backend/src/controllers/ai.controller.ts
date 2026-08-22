import type { Request, Response } from "express";
import { z } from "zod";
import { generateAiReply } from "../services/ai.service.js";

const chatSchema = z.object({
  message: z.string().trim().min(1, "Message cannot be empty").max(1000, "Message too long"),
});

export async function postAiChat(req: Request, res: Response) {
  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid request" });
  }

  try {
    const result = await generateAiReply(parsed.data.message);
    res.json(result);
  } catch (err) {
    console.error("AI chat error:", err);
    res.status(502).json({ error: "The AI assistant is temporarily unavailable." });
  }
}