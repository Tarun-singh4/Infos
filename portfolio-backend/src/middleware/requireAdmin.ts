import type { Request, Response, NextFunction } from "express";
import { env } from "../config/env.js";
import { verifySession, type SessionPayload } from "../services/auth.service.js";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      admin?: SessionPayload;
    }
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.[env.sessionCookieName];
  if (!token) {
    return res.status(401).json({ error: "Not authenticated" });
  }

  const session = verifySession(token);
  if (!session || session.role !== "admin") {
    return res.status(401).json({ error: "Not authenticated" });
  }

  req.admin = session;
  next();
}