# Docked AI chat

An alternative to the floating chat bubble (`core/MenuChatWidget`): a bar docked at the bottom of the screen. The menu filters itself to the conversation, so the guest sees only the dishes the assistant is talking about.

## Turning it on

Set it per menu in `menu_configuration`:

```json
{ "theme": "diner", "chat": "docked" }
```

- `"chat": "docked"` uses the docked bar with any theme.
- `"chat": "bubble"` uses the floating bubble, as before.
- With no `chat` set, `minimal` uses `docked` and every other theme uses `bubble`.

No theme needs changes to support it. In docked mode `MenuChatWidget` renders nothing, and `DigitalMenu/index.jsx` renders `DockedChat` next to the theme.

## How it works

| File | Role |
|---|---|
| `ChatMode.js` | Picks the mode from the config and shares it through context. |
| `useMenuChat.js` | Holds the conversation (the last 10 messages), the latest answer and the filter. Asks the agent through `core/agentClient`. `filterMenu()` gives the theme only the filtered `categories` / `itemsByCategory`, plus `filtered: true`. |
| `menuMatch.js` | Matches the dishes the agent names (`#!#{json}#!#`) to the menu. Also decides whether an answer replaces, refines or clears the filter (`[[menu:new\|same\|all]]` from the agent, or the guest's own words). |
| `DockedChat.jsx` + `dockedChat.css` | The bar. Reads the page background (every theme sets it on `<body>`) and the font of `<main>`, then picks dark or light text, so it matches any theme. Adds `padding-bottom` to `<body>` and sets `--tmm-dock-h` and `html.tmm-docked` for other fixed widgets. |
| `pruneTree.js` | Used by themes that draw sections straight from `config.category_order` (luxury, modern), so filtered menus show no empty headings. |

Tapping a dish in an answer finds it on the page by its visible name, whatever the theme's markup, then scrolls to it and highlights it.
