import type { Request, Response } from "express";
import { ContactMessage } from "../models/ContactMessage.js";

export async function getMessages(req: Request, res: Response) {
  const { filter } = req.query;
  const query = filter === "unread" ? { read: false } : {};

  const messages = await ContactMessage.find(query).sort({ createdAt: -1 });
  const total = await ContactMessage.countDocuments();
  const unread = await ContactMessage.countDocuments({ read: false });

  res.json({ messages, stats: { total, unread } });
}

export async function getMessageById(req: Request, res: Response) {
  const message = await ContactMessage.findById(req.params.id);
  if (!message) return res.status(404).json({ error: "Message not found" });
  res.json({ message });
}

export async function patchMessageRead(req: Request, res: Response) {
  const message = await ContactMessage.findByIdAndUpdate(
    req.params.id,
    { read: req.body.read !== false },
    { new: true }
  );
  if (!message) return res.status(404).json({ error: "Message not found" });
  res.json({ message });
}

export async function deleteMessage(req: Request, res: Response) {
  const message = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!message) return res.status(404).json({ error: "Message not found" });
  res.json({ success: true });
}