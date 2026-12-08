# Docked AI chat

The AI chat as a bar docked at the bottom of the screen, instead of the floating chat bubble (`core/MenuChatWidget`). The whole menu stays visible. The dishes the assistant suggests get a ✦ mark where they sit in the menu, and the bar steps through them (‹ 1 / 3 ›). While the guest scrolls down, the bar shrinks to just its input line.

## Turning it off

It is on by default. To use the floating bubble for one menu, set it in `menu_configuration`:

```json
{ "theme": "diner", "chat": "bubble" }
```

- The docked bar is the default for every menu and every theme.
- `"chat": "bubble"` keeps the floating bubble for that menu.

No theme needs changes to support it. In docked mode `MenuChatWidget` renders nothing, and `DigitalMenu/index.jsx` renders `DockedChat` next to the theme.

## How it works

| File | Role |
|---|---|
| `ChatMode.js` | Picks the mode from the config and shares it through context. |
| `useMenuChat.js` | Holds the conversation (the last 10 messages), the latest answer and the suggested dishes. Asks the agent through `core/agentClient`. `goTo(±1)` steps through the suggestions: it scrolls to the dish on the page, or opens the theme's dish card when the dish is on another screen. |
| `menuMatch.js` | Matches the dishes the agent names (`#!#{json}#!#`) to the menu. Also decides whether an answer replaces, refines or clears the suggestions (`[[menu:new\|same\|all]]` from the agent, or the guest's own words). |
| `DockedChat.jsx` + `dockedChat.css` | The bar, including the ✦ marks, the stepper, the prices in the chips and the shrinking on scroll. Reads the page background (every theme sets it on `<body>`) and the font of `<main>`, then picks dark or light text, so it matches any theme. Adds `padding-bottom` to `<body>` and sets `--tmm-dock-h` and `html.tmm-docked` for other fixed widgets. |

Tapping a dish in an answer opens it in the theme's own dish card, using the `itemSelect` the theme gives `MenuChatWidget`. Themes without a dish card (classic, minimal) scroll to it instead. The ✦ marks are added by `DockedChat`: it finds each suggested dish on the page by its visible name, whatever the theme's markup.
