import type { Request, Response } from "express";
import { z } from "zod";
import { sendContactEmail } from "../services/email.service.js";
import { ContactMessage } from "../models/ContactMessage.js";

export const contactSchema = z.object({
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

  // Persist first — a message is never lost even if the notification
  // email fails or isn't configured yet.
  let saved;
  try {
    saved = await ContactMessage.create(parsed.data);
  } catch (err) {
    console.error("Contact form DB error:", err);
    return res.status(503).json({
      error: "Couldn't save your message right now — the database isn't reachable. Please try again later.",
    });
  }

  try {
    await sendContactEmail(parsed.data);
    saved.emailDelivered = true;
    await saved.save();
  } catch (err) {
    console.error("Contact form email error:", err);
    return res.status(207).json({
      success: true,
      warning: "Your message was received, but the email notification couldn't be sent.",
    });
  }

  res.status(200).json({ success: true });
}