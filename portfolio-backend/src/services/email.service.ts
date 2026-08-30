import { env } from "../config/env.js";

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  company?: string;
  reason?: string;
}

async function sendEmail(opts: { to: string; replyTo?: string; subject: string; text: string }): Promise<void> {
  if (!env.emailProviderApiKey || !env.emailFromAddress) {
    throw new Error("Email service not configured — set EMAIL_PROVIDER_API_KEY and EMAIL_FROM_ADDRESS.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.emailProviderApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `${env.emailFromName ?? "Portfolio"} <${env.emailFromAddress}>`,
      to: opts.to,
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      subject: opts.subject,
      text: opts.text,
    }),
  });

  if (!response.ok) {
    throw new Error(`Email provider request failed: ${response.status}`);
  }
}

export async function sendContactEmail(submission: ContactSubmission): Promise<void> {
  if (!env.adminEmail) {
    throw new Error("Email service not configured — ADMIN_EMAIL is not set.");
  }

  await sendEmail({
    to: env.adminEmail,
    replyTo: submission.email,
    subject: `[Portfolio contact] ${submission.subject}`,
    text: [
      `From: ${submission.name} <${submission.email}>`,
      submission.company ? `Company: ${submission.company}` : null,
      submission.reason ? `Reason: ${submission.reason}` : null,
      "",
      submission.message,
    ].filter(Boolean).join("\n"),
  });
}

export async function sendPasswordResetEmail(toEmail: string, resetUrl: string): Promise<void> {
  await sendEmail({
    to: toEmail,
    subject: "Reset your admin password",
    text: [
      "A password reset was requested for your portfolio admin account.",
      "",
      `If this was you, open this link within 30 minutes: ${resetUrl}`,
      "",
      "If you didn't request this, you can safely ignore this email.",
    ].join("\n"),
  });
}