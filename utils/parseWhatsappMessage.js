export function parseWhatsappMessage(body) {
  const message = body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

  if (!message) return null;

  return {
    userId: message.from.replace("+", ""), // 🔥 FIX HERE
    text: message.text?.body || ""
  };
}