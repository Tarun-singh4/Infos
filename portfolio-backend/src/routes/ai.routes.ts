import { Router } from "express";
import rateLimit from "express-rate-limit";
import { postAiChat } from "../controllers/ai.controller.js";

const router = Router();

const aiRateLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many messages — please slow down." },
});

router.post("/chat", aiRateLimit, postAiChat);

export default router;