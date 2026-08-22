import { env } from "../config/env.js";
import { portfolioKnowledge } from "../data/portfolioKnowledge.js";
import { ALLOWED_AI_ACTIONS, isAllowedAiAction, type AiAction } from "../utils/aiTools.js";

export interface AiReply {
  reply: string;
  action?: AiAction;
}

const SYSTEM_PROMPT = `You are the AI assistant embedded in a personal portfolio website.
You answer questions about the portfolio owner using ONLY the knowledge block below.
If something isn't in the knowledge block, say you don't have that information — never invent it.

You may optionally suggest ONE safe navigation action per reply, chosen only from this list:
${ALLOWED_AI_ACTIONS.join(", ")}

Respond ONLY with JSON, no other text, in this exact shape:
{"reply": "your answer as plain text", "action": {"action": "one_of_the_allowed_names", "target": "optional route or id"} }
Omit "action" entirely if no navigation is relevant.

KNOWLEDGE:
${portfolioKnowledge}`;

export async function generateAiReply(userMessage: string): Promise<AiReply> {
  if (!env.aiProviderApiKey || !env.aiModel) {
    return {
      reply:
        "The AI assistant isn't configured yet — add AI_PROVIDER_API_KEY and AI_MODEL to the backend .env file to enable it.",
    };
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": env.aiProviderApiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: env.aiModel,
      max_tokens: 500,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userMessage }],
    }),
  });

  if (!response.ok) {
    throw new Error(`AI provider request failed: ${response.status}`);
  }

  const data = (await response.json()) as { content?: { type: string; text?: string }[] };
  const text = data.content?.find((block) => block.type === "text")?.text ?? "";

  try {
    const parsed = JSON.parse(text) as AiReply;
    if (parsed.action && !isAllowedAiAction(parsed.action.action)) {
      return { reply: parsed.reply };
    }
    return parsed;
  } catch {
    return { reply: text || "Sorry, I couldn't generate a response." };
  }
}