import axios from "axios";

export async function sendMessage(to, text) {
  try {
    const res = await axios.post(
      `https://graph.facebook.com/v19.0/${process.env.PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to,
        text: { body: text }
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("✅ WhatsApp sent:", res.data);

  } catch (err) {
    console.error("❌ WhatsApp send error:", err.response?.data || err.message);
  }
}