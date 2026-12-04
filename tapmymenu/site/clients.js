"use strict";

// /clients (BG) and /en/clients: every venue from the menu API's /yumm list,
// with cover photo, logo, type, slogan, opening hours and menu size, linking to
// its live menu. Built on each request from cached API data, so new clients
// appear automatically. Wi-Fi details are never shown.

const { esc, clean, meaningful } = require("./util");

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
    description: (n) =>
      `${n} ресторанта, бара, кафенета и хотела в България работят с дигитално NFC и QR меню от TapMyMenu. Разгледайте менютата им на живо.`,
    h1: "Нашите клиенти",
    lead: "Ресторанти, барове, механи, кафенета и хотели, които вече работят с TapMyMenu. Отворете менюто на всеки от тях – точно както го виждат гостите им.",
    venues: "обекта с дигитално меню",
    dishes: "позиции в менютата",
    langs: "езика за всеки гост",
    langsVal: "Всички",
    items: "позиции",
    cats: "категории",
    hours: "Работно време",
    open: "Вижте менюто →",
    empty: "Списъкът с клиенти временно не може да се зареди. Опитайте отново след малко.",
    crumb: "Клиенти",
  },
  en: {
    title: "Clients - Restaurants and Hotels with Digital Menus | TapMyMenu",
    description: (n) =>
      `${n} restaurants, bars, cafés and hotels in Bulgaria use a TapMyMenu NFC and QR digital menu. Browse their live menus.`,
    h1: "Our clients",
    lead: "Restaurants, bars, taverns, cafés and hotels already working with TapMyMenu. Open any of their menus - exactly as their guests see it.",
    venues: "venues with a digital menu",
    dishes: "items on their menus",
    langs: "languages for every guest",
    langsVal: "All",
    items: "items",
    cats: "categories",
    hours: "Opening hours",
    open: "View the menu →",
    empty: "The client list can't be loaded right now. Please try again shortly.",
    crumb: "Clients",
  },
};

function clientsPage(lang, clients) {
  const s = STR[lang];
  const shown = clients.filter((c) => c.name);
  const totalItems = shown.reduce((n, c) => n + (c.stats ? c.stats.items : 0), 0);

  const cards = shown
    .map((c) => {
      const slogan = lang === "en" && meaningful(c.sloganEn) ? clean(c.sloganEn) : meaningful(c.slogan) ? clean(c.slogan) : "";
      const hours = /\d/.test(c.hours || "") ? clean(String(c.hours).replace(/\n+/g, " · ")) : "";
      const type = venueType(c.name, c.slogan, lang);
      const stats = c.stats && c.stats.items ? `${c.stats.items} ${s.items} · ${c.stats.cats.length} ${s.cats}` : "";
      const catsLine = c.stats && c.stats.cats.length ? c.stats.cats.slice(0, 4).join(", ") + (c.stats.cats.length > 4 ? "…" : "") : "";
      return (
        `<a class="tmm-client" href="/${encodeURIComponent(c.slug)}">` +
        '<div class="tmm-client-cover">' +
        (c.cover ? `<img class="tmm-cover" src="${esc(c.cover)}" alt="${esc(c.name)}" loading="lazy" decoding="async">` : "") +
        (c.logo ? `<span class="tmm-client-logo"><img src="${esc(c.logo)}" alt="${esc(c.name)} logo" loading="lazy" decoding="async"></span>` : "") +
        "</div>" +
        '<div class="tmm-client-body">' +
        `<span class="tmm-client-type">${esc(type)}</span>` +
        `<h2>${esc(c.name)}</h2>` +
        (slogan ? `<p>${esc(slogan)}</p>` : "") +
        (stats ? `<p class="tmm-client-stats">${esc(stats)}</p>` : "") +
        (catsLine ? `<p>${esc(catsLine)}</p>` : "") +
        (hours ? `<p>${esc(s.hours)}: ${esc(hours)}</p>` : "") +
        `<span class="tmm-client-go">${esc(s.open)}</span>` +
        "</div></a>"
      );
    })
    .join("");

  const body =
    '<section class="tmm-prose-wrap"><div class="tmm-wrap">' +
    (shown.length
      ? `<div class="tmm-clients">${cards}</div>`
      : `<p class="tmm-lead">${esc(s.empty)}</p>`) +
    "</div></section>";

  const stats =
    shown.length > 0
      ? '<div class="tmm-stats">' +
        `<div><strong>${shown.length}</strong><span>${esc(s.venues)}</span></div>` +
        (totalItems ? `<div><strong>${totalItems.toLocaleString(lang === "en" ? "en-GB" : "bg-BG")}</strong><span>${esc(s.dishes)}</span></div>` : "") +
        `<div><strong>${esc(s.langsVal)}</strong><span>${esc(s.langs)}</span></div>` +
        "</div>"
      : "";

  return {
    title: s.title,
    description: s.description(shown.length || (lang === "en" ? "Many" : "Много")),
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
            numberOfItems: shown.length,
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
