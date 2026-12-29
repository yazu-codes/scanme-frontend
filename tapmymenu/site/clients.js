"use strict";

// /clients (BG) and /en/clients: every venue from the menu API's /yumm list,
// with cover photo, logo, type, slogan, opening hours and menu size, linking to
// its live menu. Built on each request from cached API data, so new clients
// appear automatically. Wi-Fi details are never shown.

const { esc, clean, meaningful } = require("./util");
const { tagText, cuisineOf } = require("./ordering");

// Venue type from the name (and slogan), first match wins.
const TYPES = [
  [/хотел|hotel/i, "Хотел и ресторант", "Hotel & restaurant"],
  [/cake|сладкар|торт|pastry|bakery/i, "Сладкарница", "Cake house"],
  [/pizza|пицари|panini/i, "Пицария", "Pizzeria"],
  [/механа|\bхан\b|tavern/i, "Механа", "Traditional tavern"],
  [/скара|grill/i, "Скара", "Grill house"],
  [/ресторант|restaurant|бистро|bistro/i, "Ресторант", "Restaurant"],
  [/\bbar\b|\bбар\b|lounge|nargile|наргиле|saloon/i, "Бар", "Bar"],
  [/cafe|café|кафе|coffee/i, "Кафене", "Café"],
];
function venueType(name, slogan, lang) {
  const hay = `${name} ${slogan}`;
  for (const [re, bg, en] of TYPES) if (re.test(hay)) return lang === "en" ? en : bg;
  return lang === "en" ? "Venue" : "Заведение";
}

function menuStats(menu) {
  if (!menu) return null;
  const items = (menu.menu_items || []).filter((i) => i && i.enabled !== false && clean(i.name));
  const cats = [];
  for (const i of items) {
    const c = clean(i.category);
    if (c && !cats.includes(c)) cats.push(c);
  }
  return { items: items.length, cats };
}

async function loadClients(getOwners, getMenu) {
  const owners = await getOwners();
  const menus = await Promise.allSettled(owners.map((o) => getMenu(o.slug)));
  return owners.map((o, i) => ({ ...o, stats: menus[i].status === "fulfilled" ? menuStats(menus[i].value) : null }));
}

const STR = {
  bg: {
    title: "Клиенти – ресторанти и хотели с дигитално меню | TapMyMenu",
    description: "Ресторанти, барове, кафенета и хотели в цяла България работят с дигитално NFC и QR меню от TapMyMenu. Разгледайте менютата им на живо.",
    h1: "Нашите клиенти",
    lead: "Ресторанти, барове, механи, кафенета и хотели, които вече работят с TapMyMenu. Отворете менюто на всеки от тях – точно както го виждат гостите им.",
    venues: "хотела и ресторанта с дигитално меню",
    langs: "езика за всеки гост",
    langsVal: "Всички",
    items: "предложения",
    cats: "категории",
    hours: "Работно време",
    open: "Вижте менюто →",
    order: "Поръчайте онлайн →",
    orderHours: { delivery: "Доставка", other: "Поръчки" },
    empty: "Списъкът с клиенти временно не може да се зареди. Опитайте отново след малко.",
    crumb: "Клиенти",
  },
  en: {
    title: "Clients - Restaurants and Hotels with Digital Menus | TapMyMenu",
    description: "Restaurants, bars, cafés and hotels across Bulgaria use a TapMyMenu NFC and QR digital menu. Browse their live menus.",
    h1: "Our clients",
    lead: "Restaurants, bars, taverns, cafés and hotels already working with TapMyMenu. Open any of their menus - exactly as their guests see it.",
    venues: "hotels and restaurants with a digital menu",
    langs: "languages for every guest",
    langsVal: "All",
    items: "items",
    cats: "categories",
    hours: "Opening hours",
    open: "View the menu →",
    order: "Order online →",
    orderHours: { delivery: "Delivery", other: "Orders" },
    empty: "The client list can't be loaded right now. Please try again shortly.",
    crumb: "Clients",
  },
};

// Live menu preview shown next to a card on hover (mouse devices only).
const PREVIEW = `
<div class="tmm-preview" id="tmm-preview" hidden aria-hidden="true">
<div class="tmm-preview-phone"><span class="tmm-preview-loading">…</span><iframe title="" tabindex="-1" loading="eager"></iframe></div>
<p class="tmm-preview-name"></p>
</div>
<script>
/* Hover preview: on devices with a mouse, resting on a client card for a moment
   shows that venue's live menu in a phone frame next to the card. The menu loads
   with ?preview=1, so it is not counted in the venue's analytics. Touch devices
   just follow the link. */
(function () {
  if (!window.matchMedia || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  var panel = document.getElementById("tmm-preview");
  var phone = panel.querySelector(".tmm-preview-phone");
  var frame = panel.querySelector("iframe");
  var name = panel.querySelector(".tmm-preview-name");
  var showT = 0, hideT = 0, current = "";
  var PHONE_W = 375; // the menu is laid out at a real phone width, then scaled down
  function size() {
    var h = Math.min(640, innerHeight - 70), w = Math.round(h / 2.05), k = w / PHONE_W;
    phone.style.width = w + "px"; phone.style.height = h + "px";
    frame.style.width = PHONE_W + "px"; frame.style.height = Math.round(h / k) + "px";
    frame.style.transform = "scale(" + k + ")";
    return { w: w, h: h + 34 };
  }
  function place(card) {
    var s = size(), r = card.getBoundingClientRect(), gap = 18;
    var left = r.right + gap + s.w < innerWidth - 8 ? r.right + gap : r.left - gap - s.w > 8 ? r.left - gap - s.w : Math.max(8, (innerWidth - s.w) / 2);
    var top = Math.min(Math.max(8, r.top + r.height / 2 - s.h / 2), innerHeight - s.h - 8);
    panel.style.left = left + "px"; panel.style.top = top + "px";
  }
  function show(card) {
    var href = card.getAttribute("href");
    if (current !== href) {
      current = href;
      panel.classList.remove("loaded");
      frame.src = href + "?preview=1";
      frame.title = card.getAttribute("data-name") || "";
      name.textContent = card.getAttribute("data-name") || "";
    }
    place(card);
    panel.hidden = false;
    requestAnimationFrame(function () { panel.classList.add("on"); });
  }
  function hide() {
    panel.classList.remove("on");
    hideT = setTimeout(function () { panel.hidden = true; }, 180);
  }
  frame.addEventListener("load", function () { panel.classList.add("loaded"); });
  Array.prototype.forEach.call(document.querySelectorAll(".tmm-client"), function (card) {
    card.addEventListener("mouseenter", function () {
      clearTimeout(hideT); clearTimeout(showT);
      showT = setTimeout(function () { show(card); }, 280);
    });
    card.addEventListener("mouseleave", function () {
      clearTimeout(showT);
      hideT = setTimeout(hide, 220);
    });
  });
  panel.addEventListener("mouseenter", function () { clearTimeout(hideT); });
  panel.addEventListener("mouseleave", function () { hideT = setTimeout(hide, 220); });
  addEventListener("scroll", function () { if (!panel.hidden) { clearTimeout(showT); hide(); } }, { passive: true });
})();
</script>`;

function clientsPage(lang, clients) {
  const s = STR[lang];
  const shown = clients.filter((c) => c.name);

  const cards = shown
    .map((c) => {
      // Clients that take orders (they come first, see server.js) show ordering instead of their slogan.
      const orders = c.orders || null;
      const slogan = orders ? "" : lang === "en" && meaningful(c.sloganEn) ? clean(c.sloganEn) : meaningful(c.slogan) ? clean(c.slogan) : "";
      const hours = /\d/.test(c.hours || "") ? clean(String(c.hours).replace(/\n+/g, " · ")) : "";
      const cuisine = cuisineOf(c.slug);
      const type = cuisine ? cuisine.type[lang === "en" ? 1 : 0] : venueType(c.name, c.slogan, lang);
      const stats = c.stats && c.stats.items ? `${c.stats.items} ${s.items} · ${c.stats.cats.length} ${s.cats}` : "";
      const catsLine = c.stats && c.stats.cats.length ? c.stats.cats.slice(0, 4).join(", ") + (c.stats.cats.length > 4 ? "…" : "") : "";
      return (
        `<a class="tmm-client" href="/${encodeURIComponent(c.slug)}" data-name="${esc(c.name)}">` +
        '<div class="tmm-client-cover">' +
        (c.cover ? `<img class="tmm-cover" src="${esc(c.cover)}" alt="${esc(c.name)}" loading="lazy" decoding="async">` : "") +
        "</div>" +
        '<div class="tmm-client-body">' +
        (c.logo ? `<span class="tmm-client-logo"><img src="${esc(c.logo)}" alt="${esc(c.name)} logo" loading="lazy" decoding="async"></span>` : "") +
        `<span class="tmm-client-type">${esc(type)}</span>` +
        `<h2>${esc(c.name)}</h2>` +
        (orders ? `<span class="tmm-order-tag">${esc(tagText(orders, lang))}</span>` : "") +
        (slogan ? `<p>${esc(slogan)}</p>` : "") +
        (stats ? `<p class="tmm-client-stats">${esc(stats)}</p>` : "") +
        (catsLine ? `<p>${esc(catsLine)}</p>` : "") +
        (hours ? `<p>${esc(s.hours)}: ${esc(hours)}</p>` : "") +
        (orders ? `<p>${esc(s.orderHours[orders.delivery ? "delivery" : "other"])}: ${esc(orders.hours[lang] || orders.hours.bg)}</p>` : "") +
        `<span class="tmm-client-go">${esc(orders ? s.order : s.open)}</span>` +
        "</div></a>"
      );
    })
    .join("");

  const body =
    '<section class="tmm-prose-wrap"><div class="tmm-wrap">' +
    (shown.length
      ? `<div class="tmm-clients">${cards}</div>`
      : `<p class="tmm-lead">${esc(s.empty)}</p>`) +
    "</div></section>" +
    (shown.length ? PREVIEW : "");

  const stats =
    shown.length > 0
      ? '<div class="tmm-stats">' +
        // Same "25+" as the homepage: not every client is in the API's /yumm list.
        `<div><strong>25+</strong><span>${esc(s.venues)}</span></div>` +
        `<div><strong>${esc(s.langsVal)}</strong><span>${esc(s.langs)}</span></div>` +
        "</div>"
      : "";

  return {
    title: s.title,
    description: s.description,
    h1: s.h1,
    lead: s.lead,
    meta: stats,
    body,
    crumb: s.crumb,
    ld: shown.length
      ? [
          {
            "@type": "ItemList",
            name: s.h1,
            itemListElement: shown.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Restaurant",
                name: c.name,
                url: `${process.env.SITE_URL || "https://tapmy.menu"}/${c.slug}`,
                ...(c.logo && { logo: c.logo }),
                ...((c.cover || c.logo) && { image: c.cover || c.logo }),
                address: { "@type": "PostalAddress", addressCountry: "BG" },
              },
            })),
          },
        ]
      : [],
  };
}

module.exports = { loadClients, clientsPage, venueType };
