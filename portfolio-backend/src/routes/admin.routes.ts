import { Router } from "express";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { getMessages, getMessageById, patchMessageRead, deleteMessage } from "../controllers/admin.controller.js";

const router = Router();

// Every route below requires a valid admin session, verified on each request.
router.use(requireAdmin);

router.get("/messages", getMessages);
router.get("/messages/:id", getMessageById);
router.patch("/messages/:id/read", patchMessageRead);
router.delete("/messages/:id", deleteMessage);

export default router;