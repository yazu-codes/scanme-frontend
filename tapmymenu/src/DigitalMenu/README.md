# DigitalMenu structure

```
DigitalMenu/
  index.jsx              <- entry point: <DigitalMenu urlname="..." theme="classic" />
  core/                  <- NEVER CHANGES. Fetching, parsing, DOM/meta side effects.
    constants.js
    utils.js
    domHelpers.js
    hooks/
      useMenuData.js         fetches the menu JSON
      useGroupedMenuItems.js groups + sorts items by category
      useDocumentMeta.js     syncs <title>/meta tags/favicon
    useDigitalMenu.js     <- the one hook every theme calls to get data
    index.js              <- barrel export: `import { ... } from "../../core"`
  themes/                 <- ALL design/UI/UX. Swap freely, add new ones freely.
    index.js              <- registry, e.g. { classic: ClassicTheme, minimal: MinimalTheme }
    shared/hooks/          reusable UI *mechanics* any theme can opt into
      useBodyBackgroundSync.js
      usePanelScrollLock.js
      useCategoryScrollSpy.js
      useGoogleFont.js
    classic/               cards, photos, sticky pill nav, slide-in panel
      Theme.jsx
      theme.css
      useThemeVars.js
      components/
    minimal/                plain editorial list, inline expand, fixed palette
      Theme.jsx
      theme.css
      components/
```

## The rule

`core/` is the non-negotiable brain: fetching, parsing, sorting, price/allergen
formatting, meta-tag syncing. It has no opinion about how anything looks and
should never import from `themes/`.

`themes/` is everything visual/interactive. Every theme receives the exact
same data shape from `core/useDigitalMenu` — `{ status, owner, config,
categories, itemsByCategory }` — and is free to render it however it wants:
different markup, different CSS, different interaction patterns (Classic uses
a sticky nav + slide-in panel; Minimal uses a plain jump list + inline
accordion and ignores the menu's configured colors entirely).

## Adding a new theme

1. Copy `themes/minimal/` (simplest starting point) to `themes/<yourTheme>/`.
2. Edit `theme.css` and the components under `components/` — anything visual
   is fair game to rewrite.
3. Reuse whatever you want from `themes/shared/hooks/` (sticky nav + scroll
   spy, slide-in panel scroll lock, font loading) or skip them if your theme
   doesn't need that interaction pattern.
4. Register it in `themes/index.js`.
5. Use it: `<DigitalMenu urlname="..." theme="yourTheme" />`.

Menus can take orders. Put `<AddToOrder item={item} />` (from `core`) on the
theme's dish card or row and in its dish details: it shows the +/− there, and
nothing on menus that don't take orders. In rows with no room next to the name,
place it right after the name-and-price line with `under`. The order button and
its sheet come by themselves.

You should never need to touch `core/` to build a new theme. If a theme needs
a new piece of *derived data* (not styling), that logic belongs in `core/`
so every theme benefits from it — themes should only ever consume core, not
duplicate its logic.

## Ordering

`core/ordering/` adds an order button and sheet next to any theme, like the
docked chat; themes only place `<AddToOrder>` on their dishes. It shows up only
when all of these are true:

- `REACT_APP_ORDERING_API_BASE` is set at build time to the address of
  `scanme-ordering`
- the menu's `order_types` (set by an admin in the dashboard) isn't empty
- `order_hours` has times for them

Outside those hours there is no way to add dishes, only a notice with the next
opening (`core/ordering/orderHours.js`). `scanme-ordering` refuses orders then,
whatever the page shows.

A menu that takes orders shows no slogan (`index.jsx` blanks it before the
theme gets it): guests order on the page, and slogans often say to call. On the
website such menus get ordering titles, descriptions and structured data and come
first in client lists (`site/ordering.js`).

The cart and the latest order live on the guest's phone, per menu. Every order
also has its own page, `/order/<id>` (`core/ordering/OrderPage.jsx`), which the
guest can save or share. It opens in a new tab once the order is sent; where the
browser doesn't allow that, a button opens it. Its address is private: keep it out of analytics.

For deliveries, `core/ordering/DeliveryAddress.jsx` asks for the guest's location
and shows a map that they move under a fixed pin. It opens at the restaurant when
the menu has a `delivery_area` (set by an admin in the dashboard), and warns
guests outside its radius. Addresses are looked up through `scanme-ordering`.

That service also decides which map is shown (`GET /geocode/config`): OpenStreetMap,
or Google once its keys are configured there, with suggestions while typing. Both
are in `core/ordering/deliveryMaps.js`. If Google's can't load, OpenStreetMap is
used. Set `REACT_APP_MAP_TILES_URL` (`https://.../{z}/{x}/{y}.png`) for other
map pictures than openstreetmap.org's, for example when traffic grows.
