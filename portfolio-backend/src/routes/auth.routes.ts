import { Router } from "express";
import rateLimit from "express-rate-limit";
import { env } from "../config/env.js";
import { postLogin, postLogout, getMe } from "../controllers/auth.controller.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: env.loginRateLimitPer15Min,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts — please try again later." },
});

router.post("/login", loginRateLimit, postLogin);
router.post("/logout", postLogout);
router.get("/me", requireAdmin, getMe);

export default router;