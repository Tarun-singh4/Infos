import type { Request, Response } from "express";
import { z } from "zod";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { verifyPassword, signSession } from "../services/auth.service.js";

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});

const isProd = env.nodeEnv === "production";

export async function postLogin(req: Request, res: Response) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Enter a valid email and password" });
  }

  // Generic message for every failure branch — never reveal whether
  // an email exists (avoids account enumeration).
  const genericError = { error: "Invalid email or password" };

  const user = await User.findOne({ email: parsed.data.email });
  if (!user) return res.status(401).json(genericError);

  const valid = await verifyPassword(user.passwordHash, parsed.data.password);
  if (!valid) return res.status(401).json(genericError);

  user.lastLoginAt = new Date();
  await user.save();

  const token = signSession({ userId: String(user._id), email: user.email, role: "admin" });

  res.cookie(env.sessionCookieName, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({ email: user.email });
}

export function postLogout(_req: Request, res: Response) {
  res.clearCookie(env.sessionCookieName);
  res.json({ success: true });
}

export function getMe(req: Request, res: Response) {
  if (!req.admin) return res.status(401).json({ error: "Not authenticated" });
  res.json({ email: req.admin.email });
}