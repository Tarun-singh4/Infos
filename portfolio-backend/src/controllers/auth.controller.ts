import type { Request, Response } from "express";
import { z } from "zod";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import {
  verifyPassword,
  hashPassword,
  signSession,
  generateResetToken,
  hashResetToken,
  resetTokenExpiry,
} from "../services/auth.service.js";
import { sendPasswordResetEmail } from "../services/email.service.js";


const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1),
});
const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
});

const resetPasswordSchema = z.object({
  token: z.string().min(1),
  newPassword: z.string().min(8, "New password must be at least 8 characters"),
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

export async function postForgotPassword(req: Request, res: Response) {
  const parsed = forgotPasswordSchema.safeParse(req.body);
  const genericResponse = {
    message: "If that email is registered, a password reset link has been sent.",
  };

  if (!parsed.success) {
    return res.json(genericResponse);
  }

  const user = await User.findOne({ email: parsed.data.email });
  if (user) {
    const token = generateResetToken();
    user.resetTokenHash = hashResetToken(token);
    user.resetTokenExpiresAt = resetTokenExpiry();
    await user.save();

    const resetUrl = `${env.frontendOrigin}/admin/reset-password?token=${token}`;

    try {
      await sendPasswordResetEmail(user.email, resetUrl);
    } catch (err) {
      console.error("Failed to send password reset email:", err);
    }
  }

  res.json(genericResponse);
}

export async function postResetPassword(req: Request, res: Response) {
  const parsed = resetPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid request" });
  }

  const tokenHash = hashResetToken(parsed.data.token);
  const user = await User.findOne({ resetTokenHash: tokenHash }).select(
    "+resetTokenHash +resetTokenExpiresAt"
  );

  if (!user || !user.resetTokenExpiresAt || user.resetTokenExpiresAt < new Date()) {
    return res.status(400).json({ error: "This reset link is invalid or has expired." });
  }

  user.passwordHash = await hashPassword(parsed.data.newPassword);
  user.resetTokenHash = undefined;
  user.resetTokenExpiresAt = undefined;
  await user.save();

  res.json({ success: true });
}