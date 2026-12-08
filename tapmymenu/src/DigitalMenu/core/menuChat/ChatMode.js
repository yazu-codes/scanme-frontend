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

// The theme's own "open this dish" function (the itemSelect it gives
// MenuChatWidget), so the docked chat can open a suggested dish in the theme's
// dish card even when that dish is on another screen (noir, ember, ...).
// A ref: { current: fn | null }, filled by MenuChatWidget in docked mode.
const DishOpenerContext = createContext(null);
export const DishOpenerProvider = DishOpenerContext.Provider;
export const useDishOpener = () => useContext(DishOpenerContext);

export function chatModeFor(config) {
  return config && config.chat === "bubble" ? "bubble" : "docked";
}
