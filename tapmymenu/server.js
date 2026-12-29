/* eslint-disable no-console */
"use strict";

/**
 * Production server for tapmy.menu (start with `node server.js` after `npm run build`).
 *
 * Why it exists: the React build is one index.html for every address, so search
 * engines and AI crawlers used to get the same page everywhere, and client menus
 * were marked noindex. This server sends each address its own HTML:
 *
 *   /                 Bulgarian landing page (English text removed)
 *   /en/              English landing page (own title, meta tags, structured data)
 *   /?lang=en         301 -> /en/
 *   /<menu>           client menu: title, description, canonical, Restaurant + Menu
 *                     structured data and the whole menu as plain HTML, fetched from
 *                     the menu API. React then loads and shows the themed menu as before.
 *   /qr/*, /c/*, /order/*, /<menu>/reviews and unknown menus: the React app with noindex
 *   /sitemap.xml      landing pages + every client menu from the API's /yumm list
 *   /llms.txt         public/llms.txt + the list of client menus
 *   everything else   static files from build/
 *
 * No dependencies beyond Node itself (Node 18+ for fetch).
 *
 * Environment:
 *   PORT                      set by Railway
 *   API_BASE                  menu API host, defaults to REACT_APP_API_BASE,
 *                             then scanme-production.up.railway.app
 *   SITE_URL                  public address, default https://tapmy.menu
 *   MENU_CURRENCY             ISO code for menu prices in structured data, default EUR
 */

const http = require("http");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const PORT = Number(process.env.PORT) || 3000;
const SITE = (process.env.SITE_URL || "https://tapmy.menu").replace(/\/+$/, "");
const API_RAW = String(process.env.API_BASE || process.env.REACT_APP_API_BASE || "scanme-production.up.railway.app").replace(/\/+$/, "");
const API = /^https?:\/\//.test(API_RAW) ? API_RAW : `https://${API_RAW}`; // the React app's REACT_APP_API_BASE is a bare host
const CURRENCY = process.env.MENU_CURRENCY || "EUR";
const BUILD = path.join(__dirname, "build");

const MENU_TTL = 5 * 60 * 1000; // menu data cache
const MISS_TTL = 60 * 1000; // "no such menu" cache
const LIST_TTL = 10 * 60 * 1000; // client list cache
const API_TIMEOUT = 4000;

// ---------------------------------------------------------------- helpers

const { esc, clean, meaningful, truncate, ldJson, isHttpUrl } = require("./site/util");
const { createSite } = require("./site");
const { townOf } = require("./site/towns");
const { orderingOf, cuisineOf, whereText, markClientLists } = require("./site/ordering");

async function getJson(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), API_TIMEOUT);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

// ---------------------------------------------------------------- page templates

const RAW = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");

// Head tags this server writes itself on every page.
const HEAD_TAGS = [
  /<title>[\s\S]*?<\/title>/g,
  /<meta name="(?:description|keywords|robots|twitter:[^"]*)"[^>]*>/g,
  /<meta property="og:[^"]*"[^>]*>/g,
  /<link rel="canonical"[^>]*>/g,
  /<link rel="alternate" hreflang="[^"]*"[^>]*>/g,
  /<script>[^<]*meta\[name="robots"\][^<]*<\/script>/g, // old client-side noindex switch
  /<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g,
];

function ldBlock(lang) {
  const re = new RegExp(`<script type="application/ld\\+json" data-tmm-lang="${lang}">[\\s\\S]*?</script>`);
  const m = RAW.match(re);
  if (!m) throw new Error(`index.html has no JSON-LD block for "${lang}"`);
  return m[0].replace(/ data-tmm-lang="[a-z]+"/, "");
}

const stripHead = (html) => HEAD_TAGS.reduce((h, re) => h.replace(re, ""), html);
const addHead = (html, tags) => html.replace("</head>", tags + "</head>");

function headTags(m) {
  const t = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    `<meta name="robots" content="${esc(m.robots)}">`,
  ];
  if (m.canonical) t.push(`<link rel="canonical" href="${esc(m.canonical)}">`);
  for (const [lang, href] of m.alternates || []) t.push(`<link rel="alternate" hreflang="${lang}" href="${esc(href)}">`);
  if (m.og) {
    const o = m.og;
    t.push(
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="${esc(o.siteName || "TapMyMenu")}">`,
      `<meta property="og:title" content="${esc(m.title)}">`,
      `<meta property="og:description" content="${esc(m.description)}">`,
      `<meta property="og:url" content="${esc(m.canonical)}">`,
      `<meta property="og:locale" content="${esc(o.locale)}">`
    );
    if (o.localeAlt) t.push(`<meta property="og:locale:alternate" content="${esc(o.localeAlt)}">`);
    if (o.image) {
      t.push(`<meta property="og:image" content="${esc(o.image)}">`);
      if (o.imageAlt) t.push(`<meta property="og:image:alt" content="${esc(o.imageAlt)}">`);
      if (o.imageWidth) t.push(`<meta property="og:image:width" content="${o.imageWidth}">`, `<meta property="og:image:height" content="${o.imageHeight}">`);
    }
    t.push(
      `<meta name="twitter:card" content="${o.image && o.large ? "summary_large_image" : "summary"}">`,
      `<meta name="twitter:title" content="${esc(m.title)}">`,
      `<meta name="twitter:description" content="${esc(m.description)}">`
    );
    if (o.image) t.push(`<meta name="twitter:image" content="${esc(o.image)}">`);
  }
  if (m.ld) t.push(m.ld);
  return t.join("");
}

// Keep only one language of the landing page's paired <span data-tmm-l="…"> texts.
function onlyLang(html, lang) {
  const other = lang === "en" ? "bg" : "en";
  return html.replace(new RegExp(`<span data-tmm-l="${other}">(?:(?!</span>)[\\s\\S])*</span>`, "g"), "");
}

const LANDING = {
  bg: {
    title: "Дигитални NFC и QR менюта за хотели и ресторанти | TapMyMenu",
    description:
      "Дървени и 3D менюта с NFC и QR за хотели и ресторанти: меню на всеки език, рум сървис, AI асистент, отзиви и анализи. Безплатно посещение и дизайн.",
    canonical: `${SITE}/`,
    og: { locale: "bg_BG", localeAlt: "en_GB", imageAlt: "Дървено NFC меню TapMyMenu на маса в хотел" },
  },
  en: {
    title: "Digital NFC & QR Menus for Hotels & Restaurants | TapMyMenu",
    description:
      "Wooden and 3D NFC/QR menus made in your hotel's style. Room service orders from the guest's phone, menus in every language, reviews and analytics. Free visit.",
    canonical: `${SITE}/en/`,
    og: { locale: "en_GB", localeAlt: "bg_BG", imageAlt: "TapMyMenu wooden NFC menu on a hotel table", image: `${SITE}/og-image-en.png` },
  },
};

function landingPage(lang) {
  const L = LANDING[lang];
  let html = onlyLang(stripHead(RAW), lang).replace(/<html lang="[a-z]+"/, `<html lang="${lang}"`);
  // Image alt text: Bulgarian in alt="", English in data-tmm-alt-en="" (client photos).
  html = html.replace(/alt="([^"]*)" data-tmm-alt-en="([^"]*)"/g, (m, bgAlt, enAlt) => `alt="${lang === "en" ? enAlt : bgAlt}"`);
  // The landing page is static HTML: it doesn't use the React app, so don't make
  // visitors download its bundle (~580 KB JS + ~190 KB CSS). Menu pages keep it.
  html = html
    .replace(/<script[^>]*\bsrc="\/static\/js\/[^"]+"[^>]*><\/script>/g, "")
    .replace(/<link[^>]*\bhref="\/static\/css\/[^"]+"[^>]*>/g, "");
  return addHead(
    html,
    headTags({
      ...L,
      robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      alternates: [["bg", `${SITE}/`], ["en", `${SITE}/en/`], ["x-default", `${SITE}/`]],
      og: { image: `${SITE}/og-image.png`, ...L.og, imageWidth: 1200, imageHeight: 630, large: true },
      ld: ldBlock(lang),
    })
  );
}

// The React app without the landing page: used for menus and every other app address.
const LANDING_START = '<div id="tmm-landing">';
const ROOT_TAG = '<div id="root">';
function appShell() {
  let html = stripHead(RAW);
  const a = html.indexOf(LANDING_START);
  const b = html.indexOf(ROOT_TAG);
  if (a === -1 || b === -1 || b < a) throw new Error("index.html: landing block or #root not found");
  html = html.slice(0, a) + html.slice(b);
  // Mark the page as app before any script runs, so #root is visible without JavaScript too.
  html = html.replace(/<html lang="([a-z]+)"[^>]*>/, '<html lang="$1" class="tmm-app">');
  // Server-rendered menu text: readable without JavaScript (crawlers), visually hidden
  // once JavaScript runs, and replaced by the React menu when it mounts.
  html = addHead(
    html,
    '<script>document.documentElement.classList.add("tmm-js")</script>' +
      "<style>#tmm-ssr{max-width:760px;margin:0 auto;padding:24px 20px 48px;font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#222;background:#fff}" +
      "#tmm-ssr h1{font-size:28px;margin:0 0 6px}#tmm-ssr h2{font-size:20px;margin:28px 0 8px;border-bottom:1px solid #ddd;padding-bottom:4px}" +
      "#tmm-ssr ul{list-style:none;margin:0;padding:0}#tmm-ssr li{padding:8px 0;border-bottom:1px solid #f0f0f0}#tmm-ssr h3{display:inline;font-size:16px;margin:0}" +
      "#tmm-ssr .p{float:right;font-weight:600}#tmm-ssr p{margin:4px 0;color:#555}" +
      "html.tmm-js #tmm-ssr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important;padding:0!important;margin:-1px!important}</style>"
  );
  return html;
}

const SHELL = appShell();
const site = createSite({ RAW, getOwners: () => getOwners(), getMenu: (slug) => getMenu(slug) });
const PAGES = { bg: landingPage("bg"), en: landingPage("en") };

function shellPage(meta, bodyHtml = "") {
  let html = addHead(SHELL, headTags(meta));
  if (meta.ssrMenu) html = html.replace(/<html lang="([a-z]+)" class="tmm-app"/, '<html lang="$1" class="tmm-app" data-tmm-ssr="menu"');
  return bodyHtml ? html.replace(ROOT_TAG, ROOT_TAG + bodyHtml) : html;
}

const NOINDEX = (title = "TapMyMenu") =>
  shellPage({ title, description: "TapMyMenu – дигитално меню.", robots: "noindex, follow" });

// ---------------------------------------------------------------- menu data

const menuCache = new Map();
async function getMenu(slug) {
  const key = slug.toLowerCase();
  const hit = menuCache.get(key);
  if (hit && Date.now() - hit.at < (hit.menu ? MENU_TTL : MISS_TTL)) return hit.menu;
  const data = await getJson(`${API}/${encodeURIComponent(slug)}?lang=bg`); // throws on network/API failure
  const menu = data && data.menu ? data.menu : null;
  menuCache.set(key, { at: Date.now(), menu });
  if (menuCache.size > 500) menuCache.delete(menuCache.keys().next().value);
  return menu;
}

let ownersCache = { at: 0, owners: [] };
// Clients that take orders come first (landing logo strip in every language, /clients,
// town pages), then these clients in this order; everyone else keeps the API's order
// after them (the sorts are stable).
const FEATURED_CLIENTS = ["babuch", "frame", "be-free", "jacks", "merul", "factory"];
const featuredRank = (slug) => {
  const i = FEATURED_CLIENTS.indexOf(String(slug).toLowerCase());
  return i < 0 ? FEATURED_CLIENTS.length : i;
};

async function getOwners() {
  if (Date.now() - ownersCache.at < LIST_TTL && ownersCache.owners.length) return ownersCache.owners;
  try {
    const data = await getJson(`${API}/yumm`);
    const owners = (Array.isArray(data && data.owners) ? data.owners : [])
      .map((o) => ({
        slug: clean(o.menu_owner_url_name),
        name: clean(o.menu_owner_name),
        slogan: meaningful(o.menu_owner_slogan) ? clean(o.menu_owner_slogan) : "",
        sloganEn: meaningful(o.menu_owner_slogan_en) ? clean(o.menu_owner_slogan_en) : "",
        hours: String(o.menu_owner_working_schedule || ""),
        logo: isHttpUrl(o.menu_owner_logo_url) ? o.menu_owner_logo_url.trim() : "",
        cover: isHttpUrl(o.menu_owner_place_background_url) ? o.menu_owner_place_background_url.trim() : "",
      }))
      .filter((o) => /^[a-z0-9][a-z0-9_-]*$/i.test(o.slug))
      .sort((a, b) => featuredRank(a.slug) - featuredRank(b.slug));
    // Whether each one takes orders is only in its menu (the list doesn't say).
    const menus = await Promise.allSettled(owners.map((o) => getMenu(o.slug)));
    owners.forEach((o, i) => {
      o.orders = menus[i].status === "fulfilled" ? orderingOf(menus[i].value) : null;
    });
    owners.sort((a, b) => Number(Boolean(b.orders)) - Number(Boolean(a.orders)));
    ownersCache = { at: Date.now(), owners };
  } catch (err) {
    console.error("client list:", err.message);
  }
  return ownersCache.owners;
}

function parseCategoryOrder(raw) {
  let v = raw;
  try {
    if (typeof v === "string") v = JSON.parse(v);
  } catch {
    return [];
  }
  if (!Array.isArray(v)) return [];
  return v.map((c) => (typeof c === "string" ? c : c && (c.name || c.category))).filter(Boolean).map(clean);
}

function groupMenu(menu) {
  const items = (menu.menu_items || [])
    .filter((i) => i && i.enabled !== false && clean(i.name))
    .sort((a, b) => (Number(a.display_order_position) || 0) - (Number(b.display_order_position) || 0));
  const groups = new Map();
  for (const cat of parseCategoryOrder(menu.menu_configuration && menu.menu_configuration.category_order)) groups.set(cat, []);
  for (const item of items) {
    const cat = clean(item.category) || "Меню";
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(item);
  }
  return [...groups].filter(([, list]) => list.length);
}

const priceOf = (item) => {
  const n = Number(item.price);
  return Number.isFinite(n) && n > 0 ? n : null;
};

function menuPage(slug, menu) {
  const owner = menu.menu_owner || {};
  const name = clean(owner.menu_owner_name) || slug;
  // Menus that take orders: everything is about ordering here, so no slogan
  // (it often says to call, e.g. "Call and order directly!").
  const orders = orderingOf(menu);
  const cuisine = cuisineOf(slug);
  const slogan = !orders && meaningful(owner.menu_owner_slogan) ? clean(owner.menu_owner_slogan) : "";
  const phone = clean(owner.menu_owner_phone);
  const logo = isHttpUrl(owner.menu_owner_logo_url) ? owner.menu_owner_logo_url.trim() : "";
  const cover = isHttpUrl(owner.menu_owner_place_background_url) ? owner.menu_owner_place_background_url.trim() : "";
  const url = `${SITE}/${slug}`;
  const groups = groupMenu(menu);
  const count = groups.reduce((n, [, list]) => n + list.length, 0);
  const cats = groups.map(([c]) => c);

  // Town (site/towns.js) for "меню {град}" searches: in the title, description, address and footer link.
  const town = townOf(slug);
  const t = town ? town.bg : "";
  // Venue first (what people search for), brand last; shortened so Google doesn't cut it (~60 chars).
  // Menus that take orders lead with ordering: "Sakura – суши с доставка, Благоевград | поръчай онлайн".
  const what = orders && (orders.delivery ? `${cuisine ? cuisine.bg : "поръчка"} с доставка` : "меню и поръчка онлайн");
  const title = [
    ...(orders && t ? [`${name} – ${what}, ${t} | поръчай онлайн`, `${name} – ${what}, ${t} | TapMyMenu`, `${name} – ${what}, ${t}`] : []),
    ...(orders ? [`${name} – ${what} | поръчай онлайн`, `${name} – ${what} | TapMyMenu`, `${name} – ${what}`] : []),
    ...(t ? [`${name} – меню и цени, ${t} | TapMyMenu`, `${name} – меню, ${t} | TapMyMenu`, `${name} – меню ${t}`] : []),
    `${name} – меню и цени | TapMyMenu`,
    `${name} – меню | TapMyMenu`,
    `${name} – меню и цени`,
  ].find((x, i, all) => x.length <= 60 || i === all.length - 1);
  const catsText = cats.length ? `${cats.slice(0, 4).join(", ")}${cats.length > 4 ? " и още" : ""}` : "";
  const orderText =
    orders &&
    (orders.delivery
      ? `Поръчайте ${cuisine ? `${cuisine.bg} ` : ""}от ${name} с доставка${t ? ` в ${t}` : ""} направо от менюто – без обаждане и без приложение. Доставка: ${orders.hours.bg}.`
      : `Поръчайте от ${name}${t ? ` в ${t}` : ""} ${whereText(orders, "bg")} направо от менюто – без приложение. Поръчки: ${orders.hours.bg}.`);
  const generated = orders
    ? // The categories only when they fit: the ordering hours must not be cut.
      orderText + (catsText && orderText.length + catsText.length + 2 <= 160 ? ` ${catsText}.` : "")
    : `Менюто на ${name}${t ? ` в ${t}` : ""}` +
      (catsText ? `: ${catsText}` : "") +
      `. ${count} предложения с цени – на вашия език, без приложение.`;
  const description = truncate(slogan ? `${slogan.replace(/[\s.!…]+$/u, "")}. ${generated}` : generated, 160);

  const venueId = `${url}#venue`;
  const ld = ldJson({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": venueId,
        name,
        url,
        ...(slogan && { description: slogan }),
        ...(phone && { telephone: phone }),
        ...((cover || logo) && { image: cover || logo }),
        ...(logo && { logo }),
        address: { "@type": "PostalAddress", ...(town && { addressLocality: town.bg }), addressCountry: "BG" },
        ...(cuisine && { servesCuisine: cuisine.schema }),
        hasMenu: { "@id": `${url}#menu` },
        // Orders go through this page (the order button on the menu).
        ...(orders && {
          potentialAction: {
            "@type": "OrderAction",
            name: orders.delivery ? "Поръчка с доставка" : "Поръчка онлайн",
            target: {
              "@type": "EntryPoint",
              urlTemplate: url,
              inLanguage: "bg",
              actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"],
            },
          },
        }),
      },
      {
        "@type": "Menu",
        "@id": `${url}#menu`,
        name: `Меню – ${name}`,
        url,
        inLanguage: "bg",
        hasMenuSection: groups.map(([cat, list]) => ({
          "@type": "MenuSection",
          name: cat,
          hasMenuItem: list.map((i) => {
            const price = priceOf(i);
            const desc = clean(i.description);
            return {
              "@type": "MenuItem",
              name: clean(i.name),
              ...(desc && { description: desc }),
              ...(isHttpUrl(i.picture_url) && { image: i.picture_url.trim() }),
              ...(price && { offers: { "@type": "Offer", price: price.toFixed(2), priceCurrency: CURRENCY } }),
            };
          }),
        })),
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "bg",
        about: { "@id": venueId },
        isPartOf: { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "TapMyMenu" },
      },
    ],
  });

  const cur = CURRENCY === "EUR" ? "€" : CURRENCY;
  const body =
    '<main id="tmm-ssr">' +
    `<header><h1>${esc(name)}</h1>` +
    (slogan ? `<p>${esc(slogan)}</p>` : "") +
    (orders ? orderBlock(name, t, cuisine, orders) : "") +
    (phone ? `<p>Телефон: <a href="tel:${esc(phone.replace(/[^\d+]/g, ""))}">${esc(phone)}</a></p>` : "") +
    "</header>" +
    groups
      .map(
        ([cat, list]) =>
          `<section><h2>${esc(cat)}</h2><ul>` +
          list
            .map((i) => {
              const price = priceOf(i);
              const en = clean(i.name_en);
              const desc = clean(i.description);
              const allergens = clean(i.allergens);
              return (
                `<li><h3>${esc(clean(i.name))}</h3>` +
                (en && en !== clean(i.name) ? ` <span lang="en">(${esc(en)})</span>` : "") +
                (price ? `<span class="p">${price.toFixed(2)} ${cur}</span>` : "") +
                (desc ? `<p>${esc(desc)}</p>` : "") +
                (allergens ? `<p>Алергени: ${esc(allergens)}</p>` : "") +
                "</li>"
              );
            })
            .join("") +
          "</ul></section>"
      )
      .join("") +
    `<footer><p>Дигитално меню от <a href="${SITE}/">TapMyMenu</a> – NFC и QR менюта за хотели и ресторанти.</p>` +
    (town && town.page ? `<p><a href="${SITE}${town.page}">Още менюта на заведения ${esc(town.where)}</a></p>` : "") +
    "</footer>" +
    "</main>";

  return shellPage(
    {
      title,
      description,
      canonical: url,
      robots: "index, follow, max-image-preview:large, max-snippet:-1",
      og: { siteName: name, locale: "bg_BG", image: cover || logo, large: Boolean(cover), imageAlt: name },
      ld,
      ssrMenu: true,
    },
    body
  );
}

// What a menu that takes orders says first, above the dishes.
function orderBlock(name, town, cuisine, orders) {
  const h = orders.delivery
    ? `Поръчайте ${cuisine ? `${cuisine.bg} ` : ""}с доставка${town ? ` в ${town}` : ""}`
    : `Поръчайте ${whereText(orders, "bg")}`;
  return (
    `<section class="order"><h2>${esc(h)}</h2>` +
    `<p>Изберете от менюто на ${esc(name)} и поръчайте направо оттук – без обаждане и без приложение. ` +
    "Виждате кога поръчката е приета и докъде е стигнала." +
    (orders.delivery ? " Плащате при доставката." : " Плащате на място.") +
    "</p>" +
    `<p>${orders.delivery ? "Поръчки за доставка" : "Поръчки"}: ${esc(orders.hours.bg)}</p>` +
    "</section>"
  );
}

// ---------------------------------------------------------------- sitemap and llms.txt

async function sitemap() {
  const owners = await getOwners();
  const alt = () =>
    `<xhtml:link rel="alternate" hreflang="bg" href="${SITE}/"/>` +
    `<xhtml:link rel="alternate" hreflang="en" href="${SITE}/en/"/>` +
    `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`;
  const urls = [
    `<url><loc>${SITE}/</loc>${alt()}</url>`,
    `<url><loc>${SITE}/en/</loc>${alt()}</url>`,
    ...site.urls().map(
      (u) =>
        `<url><loc>${SITE}${u.path}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}` +
        (u.alternates || []).map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${p}"/>`).join("") +
        "</url>"
    ),
    ...owners.map((o) => `<url><loc>${esc(`${SITE}/${o.slug}`)}</loc></url>`),
  ];
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls.join("\n") +
    "\n</urlset>\n"
  );
}

let llmsBase = "";
try {
  llmsBase = fs.readFileSync(path.join(BUILD, "llms.txt"), "utf8").trimEnd();
} catch {
  llmsBase = "# TapMyMenu";
}
async function llms() {
  const owners = await getOwners();
  const base = llmsBase + "\n" + site.llmsSection();
  if (!owners.length) return base + "\n";
  return (
    base +
    "\n\n## Venues with a TapMyMenu digital menu\n" +
    "Each link opens the venue's current menu with prices (Bulgarian, translated on the page into the guest's language).\n" +
    owners
      .map((o) => {
        const link = `- [${o.name || o.slug}](${SITE}/${o.slug})`;
        if (!o.orders) return `${link}${o.slogan ? `: ${o.slogan}` : ""}`;
        const cuisine = cuisineOf(o.slug);
        const how = o.orders.delivery ? "for delivery" : `(${whereText(o.orders, "en")})`;
        return `${link}: ${cuisine ? `${cuisine.en}; ` : ""}takes orders ${how} directly through this menu, ${o.orders.hours.en}`;
      })
      .join("\n") +
    "\n"
  );
}

// Client logos under the landing hero (placeholder <div id="tmm-client-logos"></div> in index.html).
async function withLogos(html, lang) {
  const owners = (await getOwners()).filter((o) => o.logo && o.name).slice(0, 14);
  if (!owners.length) return html;
  const clientsHref = lang === "en" ? "/en/clients" : "/clients";
  const strip =
    `<section class="tmm-logos" aria-label="${lang === "en" ? "Clients" : "Клиенти"}"><div class="tmm-wrap">` +
    `<p class="tmm-logos-title">${lang === "en" ? "Already on the table at" : "Вече на масите в"}</p><ul>` +
    owners
      .map((o) => `<li><a href="/${encodeURIComponent(o.slug)}" title="${esc(o.name)}"><img src="${esc(o.logo)}" alt="${esc(o.name)}" loading="lazy" decoding="async" width="56" height="56"></a></li>`)
      .join("") +
    `</ul><a class="tmm-logos-all" href="${clientsHref}">${lang === "en" ? "See all clients and their menus →" : "Вижте всички клиенти и менютата им →"}</a>` +
    "</div></section>";
  return html.replace('<div id="tmm-client-logos"></div>', strip);
}

// Town and segment pages list clients as plain HTML: those that take orders go
// first there too, with a label.
async function withOrdering(html) {
  if (!html.includes('class="tmm-local-clients"')) return html;
  const lang = (html.match(/<html lang="([a-z]+)"/) || [])[1];
  if (lang !== "bg" && lang !== "en") return html;
  const ordering = new Map((await getOwners()).filter((o) => o.orders).map((o) => [o.slug.toLowerCase(), o.orders]));
  return markClientLists(html, ordering, lang);
}

// ---------------------------------------------------------------- static files

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".glb": "model/gltf-binary",
  ".gltf": "model/gltf+json",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".webmanifest": "application/manifest+json",
};
const COMPRESSIBLE = /^(text\/|application\/(javascript|json|xml|manifest)|image\/svg)/;
const fileCache = new Map();

function readStatic(urlPath) {
  const file = path.normalize(path.join(BUILD, urlPath));
  if (!file.startsWith(BUILD + path.sep)) return null;
  if (fileCache.has(file)) return fileCache.get(file);
  let entry = null;
  try {
    if (fs.statSync(file).isFile()) {
      const body = fs.readFileSync(file);
      const type = TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
      entry = { body, type, gz: COMPRESSIBLE.test(type) && body.length > 1024 ? zlib.gzipSync(body) : null };
    }
  } catch {
    entry = null;
  }
  if (entry) fileCache.set(file, entry);
  return entry;
}

// ---------------------------------------------------------------- responses

// `pregz` is an already-gzipped copy of `body` (static files), used when the client accepts gzip.
function send(req, res, status, type, body, cache, pregz = null) {
  let buf = Buffer.isBuffer(body) ? body : Buffer.from(body);
  const headers = { "Content-Type": type, "Cache-Control": cache, Vary: "Accept-Encoding" };
  if (/\bgzip\b/.test(req.headers["accept-encoding"] || "") && (pregz || (COMPRESSIBLE.test(type) && buf.length > 1024))) {
    buf = pregz || zlib.gzipSync(buf);
    headers["Content-Encoding"] = "gzip";
  }
  headers["Content-Length"] = buf.length;
  res.writeHead(status, headers);
  res.end(req.method === "HEAD" ? undefined : buf);
}

const sendHtml = (req, res, html, status = 200, cache = "public, max-age=0, must-revalidate") =>
  send(req, res, status, TYPES[".html"], html, cache);

function redirect(res, location) {
  res.writeHead(301, { Location: location, "Cache-Control": "public, max-age=3600" });
  res.end();
}

// Single path segment that looks like a menu name (same rule as the React route /:urlname).
const MENU_SLUG = /^[\p{L}\p{N}][\p{L}\p{N}._-]*$/u;

// Railway terminates TLS and passes the original scheme in X-Forwarded-Proto.
// http:// requests on the public domain get a permanent redirect to https://, so Google
// keeps one address per page (it was showing http://tapmy.menu/factory and /sky).
// HSTS tells browsers to use https from then on. Local and health-check requests carry
// no X-Forwarded-Proto and are left alone.
const HSTS = "max-age=31536000";
function forceHttps(req, res) {
  const proto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim().toLowerCase();
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim().toLowerCase();
  if (proto === "http" && /^(www\.)?tapmy\.menu$/.test(host)) {
    res.writeHead(301, { Location: `https://${host}${req.url}`, "Cache-Control": "public, max-age=86400" });
    res.end();
    return true;
  }
  if (proto === "https") res.setHeader("Strict-Transport-Security", HSTS);
  return false;
}

async function handle(req, res) {
  if (forceHttps(req, res)) return;
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    return res.end();
  }
  const url = new URL(req.url, "http://localhost");
  let p;
  try {
    p = decodeURIComponent(url.pathname);
  } catch {
    return sendHtml(req, res, NOINDEX(), 400);
  }

  if (p === "/healthz") return send(req, res, 200, TYPES[".txt"], "ok", "no-store");

  if (p === "/" || p === "/index.html") {
    if (url.searchParams.get("lang") === "en") return redirect(res, "/en/");
    if (p === "/index.html") return redirect(res, "/");
    return sendHtml(req, res, await withLogos(PAGES.bg, "bg"));
  }
  if (p === "/en" || p === "/en/index.html") return redirect(res, "/en/" + url.search);
  if (p === "/en/") return sendHtml(req, res, await withLogos(PAGES.en, "en"));

  if (p === "/sitemap.xml") return send(req, res, 200, TYPES[".xml"], await sitemap(), "public, max-age=3600");
  if (p === "/llms.txt") return send(req, res, 200, TYPES[".txt"], await llms(), "public, max-age=3600");

  const file = readStatic(p);
  if (file) {
    const cache = p.startsWith("/static/") ? "public, max-age=31536000, immutable" : "public, max-age=3600";
    return send(req, res, 200, file.type, file.body, cache, file.gz);
  }

  const page = await site.handle(p);
  if (page && page.redirect) return redirect(res, page.redirect);
  if (page) return sendHtml(req, res, await withOrdering(page.html), page.status, page.cache);

  const parts = p.split("/").filter(Boolean);
  if (parts.length === 1 && MENU_SLUG.test(parts[0]) && !path.extname(parts[0])) {
    const slug = parts[0];
    try {
      const menu = await getMenu(slug);
      if (menu) {
        let html = menuPage(slug, menu);
        // Hover previews on /clients load "?preview=1": same canonical, but never indexed.
        if (url.searchParams.has("preview")) html = html.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, follow">');
        return sendHtml(req, res, html, 200, "public, max-age=60");
      }
      // No such menu: React sends the visitor to the landing page; crawlers get a 404.
      return sendHtml(req, res, NOINDEX(), 404, "public, max-age=60");
    } catch (err) {
      // Menu API down or slow: serve the normal app (it retries in the browser) without
      // telling search engines to drop the page.
      console.error(`menu ${slug}:`, err.message);
      return sendHtml(
        req,
        res,
        shellPage({ title: "Меню | TapMyMenu", description: "Дигитално меню.", robots: "index, follow", canonical: `${SITE}/${slug}` }),
        200,
        "no-store"
      );
    }
  }

  // /qr/<menu>, /c/<code>, /c/<code>/r, /order/<id>, /<menu>/reviews and anything else: the React app, not indexed.
  const known = /^\/(qr|c|order)\//.test(p) || (parts.length === 2 && parts[1] === "reviews");
  return sendHtml(req, res, NOINDEX(), known ? 200 : 404, "public, max-age=60");
}

http
  .createServer((req, res) => {
    handle(req, res).catch((err) => {
      console.error(err);
      if (!res.headersSent) sendHtml(req, res, NOINDEX(), 500, "no-store");
      else res.end();
    });
  })
  .listen(PORT, () => console.log(`tapmy.menu server on :${PORT} (menu API ${API})`));
