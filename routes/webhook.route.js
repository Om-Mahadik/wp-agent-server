import express from "express";
import { handleWebhook, verifyWebhook } from "../controllers/webhook.controller.js";

const router = express.Router();

// Meta verification (GET)
router.get("/", verifyWebhook);

// Incoming WhatsApp messages (POST)
router.post("/", handleWebhook);

export default router;