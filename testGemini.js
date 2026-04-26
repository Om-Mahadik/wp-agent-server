import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

async function test() {
  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: "You are a WhatsApp AI assistant. Reply in one line."
              }
            ]
          }
        ]
      }
    );

    console.log(
      response.data.candidates[0].content.parts[0].text
    );
  } catch (err) {
    console.error("Error:", err.response?.data || err.message);
  }
}

test();