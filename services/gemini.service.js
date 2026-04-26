import axios from "axios";

export async function getGeminiReply(messages) {
  const formatted = messages
    .map(m => `${m.sender}: ${m.text}`)
    .join("\n");

  const res = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      contents: [
        {
          parts: [
            {
              text: `
You are a WhatsApp AI assistant for a web agency.

Rules:
- Be short
- Be helpful
- Try to convert user into customer
- Mention services if needed

Conversation:
${formatted}

Reply to last user message only.
              `
            }
          ]
        }
      ]
    }
  );

  return res.data.candidates[0].content.parts[0].text;
}