import { Router } from "express";
import rateLimit from "express-rate-limit";
import { env } from "../config/env.js";
import {
  postLogin,
  postLogout,
  getMe,
  postChangePassword,
  postForgotPassword,
  postResetPassword,
} from "../controllers/auth.controller.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = Router();

const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: env.loginRateLimitPer15Min,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts — please try again later." },
});

const changePasswordRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: env.loginRateLimitPer15Min,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many attempts — please try again later." },
});

const forgotPasswordRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "If that email is registered, a password reset link has been sent." },
});

router.post("/login", loginRateLimit, postLogin);
router.post("/logout", postLogout);
router.get("/me", requireAdmin, getMe);
router.post("/change-password", requireAdmin, changePasswordRateLimit, postChangePassword);
router.post("/forgot-password", forgotPasswordRateLimit, postForgotPassword);
router.post("/reset-password", loginRateLimit, postResetPassword);

export default router;