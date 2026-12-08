// Talking to the menu AI agent (REACT_APP_AI_API_BASE). Shared by the floating
// chat (MenuChatWidget) and the minimal theme's bottom chat, so both send the
// same payload and read the same reply.
//
// The agent's reply is plain text in which every menu item it mentions is
// wrapped as #!#<single-line JSON item>#!# (see HighlightedMessage).

export const AI_API_BASE = process.env.REACT_APP_AI_API_BASE;

// How many messages (user + assistant) are kept and sent as context.
export const MAX_MESSAGES = 10;

export async function sendToAgent(payload) {
  const res = await fetch(`${AI_API_BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Agent request failed");
  const data = await res.json();
  return { content: data.Content };
}

// true when the agent answers; the chat UI stays hidden otherwise.
export async function healthCheckAgent() {
  if (!AI_API_BASE) return false;
  try {
    const res = await fetch(`${AI_API_BASE}/`, { method: "GET" });
    return res.ok && res.status === 200;
  } catch {
    return false;
  }
}

// restaurantName is the menu's url name. The key is what the agent expects.
// A message may carry `sent`: the text the agent gets, when it differs from the
// text shown to the guest (`content`), e.g. with the language note below.
export function buildAgentPayload(restaurantName, messages, temperature) {
  return {
    "3fc0469d66b2e72d3a7185687df9d459": restaurantName,
    messages: messages.map((m) => ({ type: m.type, content: m.sent ?? m.content })),
    temperature,
  };
}

// The guest's menu language (the app_locale cookie: "bg", "en", "de", ...) is
// added to the 1st question and then to every LOCALE_EVERY-th one, so it stays
// inside the last MAX_MESSAGES messages the agent sees and it keeps answering
// in that language. The guest never sees the note.
export const LOCALE_EVERY = 3;

// turn: 1 for the conversation's first question, 2 for the next, ...
export function localeNote(locale, turn) {
  if (!locale || (turn - 1) % LOCALE_EVERY !== 0) return "";
  return `\n\n[Guest language: ${locale}. Reply in this language unless I write in a different one.]`;
}

export function pushFIFO(list, item, max = MAX_MESSAGES) {
  const next = [...list, item];
  return next.length > max ? next.slice(next.length - max) : next;
}
