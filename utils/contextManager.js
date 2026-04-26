export function getRecentMessages(convo, limit = 5) {
  return convo.messages.slice(-limit);
}