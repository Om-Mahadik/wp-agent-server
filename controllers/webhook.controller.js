import Conversation from "../models/conversation.model.js";
import { parseWhatsappMessage } from "../utils/parseWhatsappMessage.js";
import { sendMessage } from "../services/whatsapp.service.js";
import { getGeminiReply } from "../services/gemini.service.js";

// VERIFY WEBHOOK (Meta handshake)
export function verifyWebhook(req, res) {
  const VERIFY_TOKEN = process.env.VERIFY_TOKEN;

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("Webhook verified ✅");
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
}

// HANDLE INCOMING MESSAGES
export async function handleWebhook(req, res) {
  try {
    const data = parseWhatsappMessage(req.body);

    if (!data) return res.sendStatus(200);

    const { userId, text } = data;

    console.log("👤 USER:", userId);
    console.log("💬 TEXT:", text);

    // 1. Find or create conversation
    let convo = await Conversation.findOne({ userId });

    if (!convo) {
      convo = new Conversation({
        userId,
        messages: []
      });
    }

    // 2. Save user message
    convo.messages.push({
      sender: "user",
      text,
      timestamp: new Date()
    });

    await convo.save();

    // 3. Get last 5 messages for context
    const lastMessages = convo.messages.slice(-5);

    // 4. Get AI response from Gemini
    const aiReply = await getGeminiReply(lastMessages);

    console.log("🤖 AI REPLY:", aiReply);

    // 5. Send reply to WhatsApp
    await sendMessage(userId, aiReply);

    // 6. Save bot message
    convo.messages.push({
      sender: "bot",
      text: aiReply,
      timestamp: new Date()
    });

    await convo.save();

    return res.sendStatus(200);

  } catch (err) {
    console.error("Webhook Error:", err);
    return res.sendStatus(200);
  }
}