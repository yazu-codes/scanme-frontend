import { createContext, useContext } from "react";

// Which AI chat a menu uses:
//   "docked"  the default: the bar docked at the bottom that also filters the menu to the
//             conversation (core/menuChat), rendered by DigitalMenu/index.jsx
//             next to the theme. In this mode MenuChatWidget renders nothing,
//             so no theme needs to change to switch.
//   "bubble"  the floating button + bottom sheet (core/MenuChatWidget)
//
// Every menu uses "docked" unless its menu_configuration has "chat": "bubble".
const ChatModeContext = createContext("docked");

export const ChatModeProvider = ChatModeContext.Provider;
export const useChatMode = () => useContext(ChatModeContext);

export function chatModeFor(config) {
  return config && config.chat === "bubble" ? "bubble" : "docked";
}
