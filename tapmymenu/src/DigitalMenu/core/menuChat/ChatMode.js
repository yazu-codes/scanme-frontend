import { createContext, useContext } from "react";

// Which AI chat a menu uses:
//   "bubble"  the floating button + bottom sheet (core/MenuChatWidget), the default
//   "docked"  the bar docked at the bottom that also filters the menu to the
//             conversation (core/menuChat), rendered by DigitalMenu/index.jsx
//             next to the theme. In this mode MenuChatWidget renders nothing,
//             so no theme needs to change to switch.
//
// Set per menu with "chat": "docked" | "bubble" in menu_configuration. The
// minimal theme defaults to "docked", every other theme to "bubble".
const ChatModeContext = createContext("bubble");

export const ChatModeProvider = ChatModeContext.Provider;
export const useChatMode = () => useContext(ChatModeContext);

export function chatModeFor(config) {
  const chat = config && config.chat;
  if (chat === "docked" || chat === "bubble") return chat;
  return config && config.theme === "minimal" ? "docked" : "bubble";
}
