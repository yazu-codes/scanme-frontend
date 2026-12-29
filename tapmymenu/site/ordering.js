"use strict";

// Menus that take orders through TapMyMenu (core/ordering in the React app).
// A menu takes orders when its order_types isn't empty and order_hours has
// times for at least one of them; that's when guests can actually order. Such
// menus get titles, descriptions and structured data about ordering, and come
// first in the client lists.

const { esc } = require("./util");

// What people search for, per client, for the titles of menus that take
// orders ("суши с доставка"). The menu API has no cuisine field; add clients
// here when they start taking orders. schema: schema.org servesCuisine;
// type: the label on /clients.
const CUISINE = {
  sakura: { bg: "суши", en: "sushi", schema: "Sushi", type: ["Суши ресторант", "Sushi restaurant"] },
  pataya: { bg: "пица", en: "pizza", schema: "Pizza", type: ["Пицария", "Pizzeria"] },
  ganache: { bg: "торти и сладкиши", en: "cakes and desserts", schema: "Desserts", type: ["Сладкарница", "Cake house"] },
  eatalian: { bg: "италианска кухня", en: "Italian food", schema: "Italian", type: ["Италиански ресторант", "Italian restaurant"] },
  "red-hot": { bg: "стекове", en: "steaks", schema: "Steakhouse", type: ["Стекхаус", "Steakhouse"] },
};
const cuisineOf = (slug) => CUISINE[String(slug).toLowerCase()] || null;

const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const DAY_NAMES = {
  bg: ["пон", "вт", "ср", "чет", "пет", "съб", "нед"],
  en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
};
const TIME = /^([01]\d|2[0-3]):([0-5]\d)$/;

// "11:00–22:00", several ranges joined; "" when the day has none.
function dayText(ranges, lang) {
  return (Array.isArray(ranges) ? ranges : [])
    .filter((r) => r && TIME.test(r.open) && TIME.test(r.close))
    .map((r) => (r.open === r.close ? (lang === "en" ? "24 hours" : "денонощно") : `${r.open}–${r.close}`))
    .join(lang === "en" ? " and " : " и ");
}

// One type's week as text: "пон–пет 11:00–22:00, съб–нед 12:00–22:00".
function hoursText(week, lang = "bg") {
  const names = DAY_NAMES[lang] || DAY_NAMES.bg;
  const days = DAYS.map((d) => dayText(week && week[d], lang));
  if (days.every((d) => d && d === days[0])) return `${lang === "en" ? "daily" : "всеки ден"} ${days[0]}`;
  const parts = [];
  for (let i = 0; i < 7; ) {
    if (!days[i]) {
      i++;
      continue;
    }
    let j = i;
    while (j + 1 < 7 && days[j + 1] === days[i]) j++;
    parts.push(`${i === j ? names[i] : `${names[i]}–${names[j]}`} ${days[i]}`);
    i = j + 1;
  }
  return parts.join(", ");
}

// -> null, or { types: ["delivery", ...] with hours, delivery: bool, main: the
// type the texts are about (delivery when there is one), hours: { bg, en } }.
function orderingOf(menu) {
  if (!menu || !Array.isArray(menu.order_types)) return null;
  const hours = menu.order_hours || {};
  const types = menu.order_types.filter((t) => typeof t === "string" && hoursText(hours[t], "bg"));
  if (!types.length) return null;
  const main = types.includes("delivery") ? "delivery" : types[0];
  return {
    types,
    delivery: types.includes("delivery"),
    main,
    hours: { bg: hoursText(hours[main], "bg"), en: hoursText(hours[main], "en") },
  };
}

// For lists of clients: what the label says.
const TAG = {
  bg: { delivery: "Поръчай с доставка", other: "Поръчай онлайн" },
  en: { delivery: "Order for delivery", other: "Order online" },
};
const tagText = (orders, lang) => (TAG[lang] || TAG.bg)[orders.delivery ? "delivery" : "other"];

// Where in the place guests order from, for menus without delivery.
const WHERE = {
  bg: { table: "от масата", room: "в стаята" },
  en: { table: "at the table", room: "to the room" },
};
function whereText(orders, lang) {
  const w = WHERE[lang] || WHERE.bg;
  return orders.types.map((t) => w[t]).filter(Boolean).join(lang === "en" ? " or " : " и ");
}

// In <ul class="tmm-local-clients"> lists (town and segment pages): clients
// that take orders move first and get the label inside their link.
function markClientLists(html, ordering, lang) {
  if (!ordering.size || !html.includes('class="tmm-local-clients"')) return html;
  return html.replace(/(<ul class="tmm-local-clients">)([\s\S]*?)(<\/ul>)/g, (all, open, inner, close) => {
    const items = inner.match(/<li>[\s\S]*?<\/li>/g);
    if (!items) return all;
    const first = [];
    const rest = [];
    for (const li of items) {
      const m = li.match(/^<li><a href="\/([a-z0-9_-]+)">/i);
      const orders = m && ordering.get(m[1].toLowerCase());
      if (!orders) {
        rest.push(li);
        continue;
      }
      first.push(li.replace(/<\/strong><\/a>/, `</strong> <span class="tmm-order-tag">${esc(tagText(orders, lang))}</span></a>`));
    }
    return open + first.join("") + rest.join("") + close;
  });
}

module.exports = { orderingOf, hoursText, cuisineOf, tagText, whereText, markClientLists };
