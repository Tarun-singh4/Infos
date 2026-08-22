import { Router } from "express";
import rateLimit from "express-rate-limit";
import { postContact } from "../controllers/contact.controller.js";

const router = Router();

const contactRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many messages sent — please try again later." },
});

router.post("/", contactRateLimit, postContact);

export default router;