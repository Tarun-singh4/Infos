import { env } from "../config/env.js";

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
  reason?: string;
}

export async function sendContactEmail(submission: ContactSubmission): Promise<void> {
  if (!env.emailProviderApiKey || !env.emailFromAddress || !env.adminEmail) {
    throw new Error(
      "Email service not configured — set EMAIL_PROVIDER_API_KEY, EMAIL_FROM_ADDRESS, and ADMIN_EMAIL."
    );
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.emailProviderApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `${env.emailFromName ?? "Portfolio Contact Form"} <${env.emailFromAddress}>`,
      to: env.adminEmail,
      reply_to: submission.email,
      subject: `[Portfolio contact] ${submission.subject}`,
      text: [
        `From: ${submission.name} <${submission.email}>`,
        submission.company ? `Company: ${submission.company}` : null,
        submission.reason ? `Reason: ${submission.reason}` : null,
        "",
        submission.message,
      ].filter(Boolean).join("\n"),
    }),
  });

  if (!response.ok) {
    throw new Error(`Email provider request failed: ${response.status}`);
  }
}