import { siteConfig } from "@/config/site";

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
  reason?: string;
}

export async function submitContactForm(data: ContactFormData): Promise<void> {
  const res = await fetch(`${siteConfig.apiBaseUrl}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? "Couldn't send your message. Please try again.");
  }
}