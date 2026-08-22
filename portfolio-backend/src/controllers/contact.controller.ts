import type { Request, Response } from "express";
import { z } from "zod";
import { sendContactEmail } from "../services/email.service.js";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(200),
  subject: z.string().trim().min(1, "Subject is required").max(150),
  message: z.string().trim().min(10, "Message is too short").max(5000),
  company: z.string().trim().max(150).optional(),
  reason: z.string().trim().max(150).optional(),
});

export async function postContact(req: Request, res: Response) {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid submission" });
  }

  try {
    await sendContactEmail(parsed.data);
    res.status(200).json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    const message =
      err instanceof Error && err.message.startsWith("Email service not configured")
        ? "The contact form isn't fully set up yet — the site owner needs to add email credentials."
        : "Couldn't send your message right now. Please try again later.";
    res.status(503).json({ error: message });
  }
}