import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { randomBytes, createHash } from "crypto";


const SESSION_TTL = "7d";
const RESET_TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes
export interface SessionPayload {
  userId: string;
  email: string;
  role: "admin";
}

export async function hashPassword(plain: string): Promise<string> {
  return argon2.hash(plain, { type: argon2.argon2id });
}

export async function verifyPassword(hash: string, plain: string): Promise<boolean> {
  return argon2.verify(hash, plain);
}

export function signSession(payload: SessionPayload): string {
  return jwt.sign(payload, env.jwtSecret, { expiresIn: SESSION_TTL });
}

export function verifySession(token: string): SessionPayload | null {
  try {
    return jwt.verify(token, env.jwtSecret) as SessionPayload;
  } catch {
    return null;
  }
}


// export async function ensureAdminAccountExists(): Promise<void> {
//   if (!env.adminEmail || !env.adminInitialPassword) return;

//   const existing = await User.findOne({ email: env.adminEmail.toLowerCase() });
//   if (existing) return;

//   const passwordHash = await hashPassword(env.adminInitialPassword);
//   await User.create({ email: env.adminEmail.toLowerCase(), passwordHash, role: "admin" });
//   console.log(`[auth] created initial admin account for ${env.adminEmail}`);
// }

export function generateResetToken(): string {
  return randomBytes(32).toString("hex");
}

export function hashResetToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function resetTokenExpiry(): Date {
  return new Date(Date.now() + RESET_TOKEN_TTL_MS);
}

export async function ensureAdminAccountExists(): Promise<void> {
  if (!env.adminEmail || !env.adminInitialPassword) return;

  const email = env.adminEmail.toLowerCase();

  const existing = await User.findOne({ email });

  if (existing) {
    if (!existing.passwordHash) {
      existing.passwordHash = await hashPassword(env.adminInitialPassword);
      existing.role = "admin";
      await existing.save();

      console.log(`[auth] repaired admin account for ${env.adminEmail}`);
    }

    return;
  }

  const passwordHash = await hashPassword(env.adminInitialPassword);

  await User.create({
    email,
    passwordHash,
    role: "admin",
  });

  console.log(`[auth] created initial admin account for ${env.adminEmail}`);
}