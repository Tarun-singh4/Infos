import { siteConfig } from "@/config/site";

export interface AiChatResponse {
  reply: string;
  action?: { action: string; target?: string };
  error?: string;
}

export async function sendAiMessage(message: string): Promise<AiChatResponse> {
  const res = await fetch(`${siteConfig.apiBaseUrl}/ai/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });

  const data = (await res.json()) as AiChatResponse;

  if (!res.ok) {
    throw new Error(data.error ?? "The AI assistant is unavailable right now.");
  }

  return data;
}