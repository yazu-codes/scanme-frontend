"use strict";

// Shared layout for the server-rendered content pages (product pages, clients,
// prices, blog). Reuses the landing page's own stylesheet (taken from the built
// index.html at startup), so every page matches tapmy.menu's look, plus a few
// rules for long-form text, cards and the blog. No React, no client JS.

const { esc, ldJson } = require("./util");

const SITE = (process.env.SITE_URL || "https://tapmy.menu").replace(/\/+$/, "");

const LOGO_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a11 11 0 0 1 16 0M7.5 14.5a6 6 0 0 1 9 0" fill="none" stroke="#C9A45C" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="18.5" r="2" fill="#C9A45C"/></svg>';

// Company details for the footer. Fill these in (Railway variables or here) and
// they appear on every page; empty values are simply not shown.
const COMPANY = {
  legalName: process.env.COMPANY_LEGAL_NAME || "",
  eik: process.env.COMPANY_EIK || "",
};

// Social profiles: shown in every footer and listed as sameAs in the structured data.
const SOCIAL = [
  { name: "Instagram", handle: "@tapmy.menu", url: "https://www.instagram.com/tapmy.menu/" },
  { name: "TikTok", handle: "@tapmymenu.bg", url: "https://www.tiktok.com/@tapmymenu.bg" },
];

const LOCALES = { bg: "bg_BG", en: "en_GB", sq: "sq_AL", el: "el_GR" };

const T = {
  bg: {
    home: "/",
    nav: [
      ["/roomservice", "Рум сървис"],
      ["/clients", "Клиенти"],
      ["/prices", "Цени"],
      ["/blog", "Блог"],
    ],
    book: "Запазете посещение",
    bookHref: "/#tmm-book",
    products: "Продукти",
    company: "TapMyMenu",
    contact: "Контакти",
    productLinks: [
      ["/nfc-menu", "NFC меню"],
      ["/qr-menu", "QR меню"],
      ["/wooden-menus", "Дървени и 3D менюта"],
      ["/roomservice", "Рум сървис"],
      ["/restaurants", "Дигитално меню за ресторант"],
      ["/digitalno-menyu-bar", "Дигитално меню за бар"],
      ["/digitalno-menyu-plazh", "Дигитално меню за плаж"],
      ["/digitalno-menyu-diskoteka", "Дигитално меню за дискотека и клуб"],
      ["/digitalno-menyu-fitnes", "Дигитално меню за фитнес"],
      ["/digitalni-menyuta", "Всички видове заведения →"],
    ],
    companyLinks: [
      ["/clients", "Клиенти"],
      ["/prices", "Цени"],
      ["/blog", "Блог"],
      ["/privacy", "Поверителност"],
    ],
    townLinks: [
      ["/digitalno-menyu-sofia", "София"],
      ["/digitalno-menyu-blagoevgrad", "Благоевград"],
      ["/digitalno-menyu-bansko", "Банско"],
      ["/digitalno-menyu-chernomorie", "Черноморие"],
    ],
    phone: "Телефон",
    message: "Пишете ни",
    area: "Работим с хотели и ресторанти в цяла България.",
    where: "Къде работим",
    eik: "ЕИК",
    ctaTitle: "Вижте го на живо във вашия обект",
    ctaText: "Идваме с мостри и готов дизайн на вашето меню. Безплатно, около 30 минути, без ангажимент.",
    ctaBtn: "Запазете безплатно посещение",
    faq: "Често задавани въпроси",
    crumbHome: "Начало",
    langLabel: "Език / Language",
    menu: "Меню",
    announce: "Безплатно посещение с мостри и готов дизайн на вашето меню",
    announceLink: "Запазете посещение →",
    call: "Обадете се",
  },
  en: {
    home: "/en/",
    nav: [
      ["/en/roomservice", "Room service"],
      ["/en/clients", "Clients"],
      ["/en/prices", "Prices"],
      ["/blog", "Blog (BG)"],
    ],
    book: "Book a visit",
    bookHref: "/en/#tmm-book",
    products: "Products",
    company: "TapMyMenu",
    contact: "Contact",
    productLinks: [
      ["/en/nfc-menu", "NFC menu"],
      ["/en/qr-menu", "QR code menu"],
      ["/en/wooden-menus", "Wooden and 3D menus"],
      ["/en/roomservice", "Room service"],
      ["/en/restaurants", "Digital menu for restaurants"],
      ["/en/digitalno-menyu-bar", "Digital menu for bars"],
      ["/en/digitalno-menyu-plazh", "Digital menu for beach bars"],
      ["/en/digitalno-menyu-diskoteka", "Digital menu for nightclubs"],
      ["/en/digitalno-menyu-fitnes", "Digital menu for gyms"],
    ],
    companyLinks: [
      ["/en/clients", "Clients"],
      ["/en/prices", "Prices"],
      ["/blog", "Blog (Bulgarian)"],
      ["/en/privacy", "Privacy"],
    ],
    townLinks: [
      ["/en/digitalno-menyu-sofia", "Sofia"],
      ["/en/digitalno-menyu-blagoevgrad", "Blagoevgrad"],
      ["/en/digitalno-menyu-bansko", "Bansko"],
      ["/en/digitalno-menyu-chernomorie", "Black Sea coast"],
    ],
    phone: "Phone",
    message: "Message us",
    area: "We work with hotels and restaurants across Bulgaria.",
    where: "Where we work",
    eik: "Company ID",
    ctaTitle: "See it live at your venue",
    ctaText: "We come with samples and a ready design of your menu. Free, about 30 minutes, no commitment.",
    ctaBtn: "Book a free visit",
    faq: "Frequently asked questions",
    crumbHome: "Home",
    langLabel: "Език / Language",
    menu: "Menu",
    announce: "A free visit with samples and a ready design of your menu",
    announceLink: "Book a visit →",
    call: "Call us",
  },
};

// Extra styles for content pages, scoped like the landing page's own CSS.
const PAGE_CSS = `
#tmm-landing .tmm-page-hero{padding:72px 0 56px;border-bottom:1px solid var(--tmm-line);position:relative;overflow:hidden}
#tmm-landing .tmm-page-hero::before{content:"";position:absolute;inset:auto -10% -60% 40%;height:90%;background:radial-gradient(ellipse at center,rgba(201,164,92,.12),transparent 65%);pointer-events:none}
#tmm-landing .tmm-crumbs{display:flex;flex-wrap:wrap;gap:8px;color:var(--tmm-muted);font-size:14px;margin-bottom:22px}
#tmm-landing .tmm-crumbs a{color:var(--tmm-muted);text-decoration:none}
#tmm-landing .tmm-crumbs a:hover{color:var(--tmm-gold-light)}
#tmm-landing .tmm-crumbs span[aria-hidden]{opacity:.5}
#tmm-landing .tmm-page-hero h1{font-size:clamp(38px,4.6vw,60px);max-width:20ch}
#tmm-landing .tmm-page-hero .tmm-lead{margin-top:22px;max-width:62ch}
#tmm-landing .tmm-page-hero .tmm-hero-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
#tmm-landing .tmm-meta{color:var(--tmm-muted);font-size:14px;margin-top:18px}
#tmm-landing .tmm-prose-wrap{padding:64px 0 24px}
#tmm-landing .tmm-prose{max-width:760px}
#tmm-landing .tmm-prose > * + *{margin-top:18px}
#tmm-landing .tmm-prose h2{font-size:clamp(30px,3.4vw,40px);max-width:none;margin-top:56px}
#tmm-landing .tmm-prose h2:first-child{margin-top:0}
#tmm-landing .tmm-prose h3{font-size:24px;margin-top:32px}
#tmm-landing .tmm-prose p,#tmm-landing .tmm-prose li{color:var(--tmm-cream);font-size:18px;line-height:1.75}
#tmm-landing .tmm-prose ul,#tmm-landing .tmm-prose ol{padding-left:22px}
#tmm-landing .tmm-prose ul{list-style:disc}
#tmm-landing .tmm-prose ol{list-style:decimal}
#tmm-landing .tmm-prose li{margin-top:8px}
#tmm-landing .tmm-prose li::marker{color:var(--tmm-gold)}
#tmm-landing .tmm-prose strong{color:var(--tmm-cream)}
#tmm-landing .tmm-prose a{color:var(--tmm-gold-light);text-decoration:underline;text-underline-offset:3px}
#tmm-landing .tmm-prose blockquote{border-left:2px solid var(--tmm-gold);padding:6px 0 6px 20px;color:var(--tmm-cream);font-family:var(--tmm-serif);font-size:24px;line-height:1.35}
#tmm-landing .tmm-prose table{width:100%;border-collapse:collapse;font-size:16px;margin-top:22px}
#tmm-landing .tmm-prose th,#tmm-landing .tmm-prose td{border-bottom:1px solid var(--tmm-line);padding:12px 10px;text-align:left;vertical-align:top;color:var(--tmm-cream)}
#tmm-landing .tmm-prose th{color:var(--tmm-gold-light);font-weight:700}
#tmm-landing .tmm-prose .tmm-note{border:1px solid var(--tmm-line);background:rgba(201,164,92,.06);padding:18px 20px;border-radius:3px}
#tmm-landing .tmm-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:28px}
#tmm-landing .tmm-card{border:1px solid var(--tmm-line);border-radius:0;padding:24px;background:var(--tmm-card)}
#tmm-landing .tmm-card h3{font-weight:400}
#tmm-landing .tmm-card h3{font-size:24px;margin:0 0 8px}
#tmm-landing .tmm-card p{color:var(--tmm-muted);font-size:15.5px}
#tmm-landing .tmm-card a{color:var(--tmm-gold-light)}
@media (max-width:900px){#tmm-landing .tmm-grid3{grid-template-columns:1fr}}
#tmm-landing .tmm-cta-band{padding:80px 0;text-align:left}
#tmm-landing .tmm-cta-band .tmm-cta-box{border:1px solid var(--tmm-gold);border-radius:0;box-shadow:inset 0 0 0 8px var(--tmm-espresso),inset 0 0 0 9px rgba(195,162,102,.3);padding:44px;display:flex;justify-content:space-between;align-items:center;gap:32px;flex-wrap:wrap;background:linear-gradient(135deg,rgba(201,164,92,.10),transparent 60%)}
#tmm-landing .tmm-cta-band h2{font-size:clamp(30px,3.4vw,42px);max-width:22ch}
#tmm-landing .tmm-cta-band p{color:var(--tmm-muted);margin-top:10px;max-width:52ch}
#tmm-landing .tmm-related{padding:64px 0 72px}
@media (max-width:640px){#tmm-landing .tmm-related{padding:56px 0 64px}}
#tmm-landing .tmm-related h2{font-size:30px;margin-bottom:20px}
#tmm-landing .tmm-related ul{display:flex;flex-wrap:wrap;gap:10px;list-style:none}
#tmm-landing .tmm-related a{display:inline-block;border:1px solid var(--tmm-line);border-radius:0;padding:10px 18px;color:var(--tmm-cream);text-decoration:none;font-size:15px}
#tmm-landing .tmm-related a:hover{border-color:var(--tmm-gold);color:var(--tmm-gold-light)}
#tmm-landing .tmm-nav{display:flex;gap:22px;align-items:center}
#tmm-landing .tmm-nav a{color:var(--tmm-muted);text-decoration:none;font-size:15px;font-weight:600}
#tmm-landing .tmm-nav a:hover,#tmm-landing .tmm-nav a[aria-current="page"]{color:var(--tmm-gold-light)}
@media (max-width:900px){#tmm-landing .tmm-nav{display:none}}
/* clients */
#tmm-landing .tmm-clients{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:8px}
@media (max-width:960px){#tmm-landing .tmm-clients{grid-template-columns:1fr 1fr}}
@media (max-width:600px){#tmm-landing .tmm-clients{grid-template-columns:1fr}}
#tmm-landing .tmm-client{display:flex;flex-direction:column;border:1px solid var(--tmm-line);border-radius:0;overflow:hidden;background:var(--tmm-card);text-decoration:none;color:var(--tmm-cream);transition:border-color .2s,transform .2s}
#tmm-landing .tmm-client:hover{border-color:var(--tmm-gold);transform:translateY(-2px)}
#tmm-landing .tmm-client-cover{position:relative;aspect-ratio:16/9;min-height:0;background:linear-gradient(160deg,var(--tmm-oak),var(--tmm-walnut));overflow:hidden}
#tmm-landing .tmm-client-cover img.tmm-cover{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;opacity:.88}
#tmm-landing .tmm-client-logo{position:relative;z-index:1;flex:none;margin:-50px 0 6px;width:64px;height:64px;border-radius:50%;background:#fff;border:2px solid var(--tmm-charcoal);overflow:hidden;display:grid;place-items:center}
#tmm-landing .tmm-client-logo img{width:100%;height:100%;object-fit:contain;padding:6px}
#tmm-landing .tmm-client-body{padding:18px 18px 20px;display:flex;flex-direction:column;gap:6px;flex:1}
#tmm-landing .tmm-client-type{color:var(--tmm-gold);font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
#tmm-landing .tmm-client h2{font-size:26px;max-width:none;font-weight:400}
#tmm-landing .tmm-client p{color:var(--tmm-muted);font-size:15px}
#tmm-landing .tmm-client .tmm-client-stats{font-size:14px;color:#D9CDB9}
#tmm-landing .tmm-client .tmm-client-go{margin-top:auto;padding-top:10px;color:var(--tmm-gold-light);font-weight:700;font-size:15px}
#tmm-landing .tmm-stats{display:flex;gap:48px;flex-wrap:wrap;margin-top:34px}
#tmm-landing .tmm-stats strong{display:block;font-family:var(--tmm-serif);font-weight:400;font-size:48px;color:var(--tmm-gold);line-height:1}
#tmm-landing .tmm-stats span{color:var(--tmm-muted);font-size:15px}

/* hover preview of a client's live menu */
#tmm-landing .tmm-preview{position:fixed;z-index:50;opacity:0;transform:translateY(6px) scale(.98);transition:opacity .18s,transform .18s;pointer-events:auto}
#tmm-landing .tmm-preview[hidden]{display:none}
#tmm-landing .tmm-preview.on{opacity:1;transform:none}
#tmm-landing .tmm-preview-phone{position:relative;overflow:hidden;border-radius:28px;background:#0e0b09;border:8px solid #0e0b09;box-shadow:0 30px 60px -20px rgba(0,0,0,.85),0 0 0 1px rgba(227,201,142,.25)}
#tmm-landing .tmm-preview-phone iframe{position:absolute;left:0;top:0;border:0;transform-origin:0 0;background:#fff;opacity:0;transition:opacity .2s}
#tmm-landing .tmm-preview.loaded .tmm-preview-phone iframe{opacity:1}
#tmm-landing .tmm-preview-loading{position:absolute;inset:0;display:grid;place-items:center;color:var(--tmm-gold);font-size:28px;letter-spacing:.2em;animation:tmmPulse 1s infinite alternate}
@keyframes tmmPulse{from{opacity:.3}to{opacity:1}}
#tmm-landing .tmm-preview-name{margin:10px auto 0;width:max-content;max-width:100%;padding:5px 12px;border-radius:999px;background:var(--tmm-espresso);border:1px solid var(--tmm-line);color:var(--tmm-cream);font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* client photos inside content pages */
#tmm-landing .tmm-prose .tmm-photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}
#tmm-landing .tmm-prose .tmm-photos figure{margin:0;background:var(--tmm-card);border:1px solid var(--tmm-line)}
#tmm-landing .tmm-prose .tmm-photos img{display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:cover}
#tmm-landing .tmm-prose .tmm-photos figcaption{padding:8px 10px;font-size:13px;line-height:1.4;color:var(--tmm-muted)}
@media (max-width:640px){#tmm-landing .tmm-prose .tmm-photos{grid-template-columns:1fr 1fr;gap:10px}}
/* local pages: client list */
#tmm-landing .tmm-prose ul.tmm-local-clients{list-style:none;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10px}
#tmm-landing .tmm-prose ul.tmm-local-clients li{margin:0;padding:14px 16px;border:1px solid var(--tmm-line);background:var(--tmm-card);font-size:16px}
#tmm-landing .tmm-prose ul.tmm-local-clients a{text-decoration:none}
/* clients that take orders */
#tmm-landing .tmm-order-tag{display:inline-block;align-self:flex-start;margin:6px 0 2px;padding:3px 9px;border:1px solid var(--tmm-gold);color:var(--tmm-gold-light);font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;line-height:1.4;vertical-align:middle}
#tmm-landing .tmm-prose ul.tmm-local-clients .tmm-order-tag{margin:0 0 0 6px}
@media (max-width:640px){#tmm-landing .tmm-prose ul.tmm-local-clients{grid-template-columns:1fr}}
/* blog */
#tmm-landing .tmm-posts{display:grid;grid-template-columns:1fr 1fr;gap:22px}
@media (max-width:760px){#tmm-landing .tmm-posts{grid-template-columns:1fr}}
#tmm-landing .tmm-post{border:1px solid var(--tmm-line);border-radius:0;padding:28px;text-decoration:none;color:var(--tmm-cream);display:flex;flex-direction:column;gap:10px;background:var(--tmm-card);transition:border-color .2s,transform .2s}
#tmm-landing .tmm-post:hover{border-color:var(--tmm-gold);transform:translateY(-2px)}
#tmm-landing .tmm-post h2{font-size:27px;max-width:none;font-weight:400}
#tmm-landing .tmm-post p{color:var(--tmm-muted);font-size:15.5px}
#tmm-landing .tmm-post small{color:var(--tmm-gold);font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
`;

// Guard: an unclosed "{" here silently disables every style after it (this broke /clients once).
{
  let depth = 0, min = 0;
  for (const ch of PAGE_CSS) { if (ch === "{") depth++; if (ch === "}") depth--; min = Math.min(min, depth); }
  if (depth !== 0 || min < 0) console.error(`site/layout.js: PAGE_CSS has unbalanced braces (${depth}); page styles will break`);
}

// Closes the mobile menu after a link tap, an outside tap or Escape. The menu
// itself works without it (<details>).
const MENU_JS =
  '<script>(function(){var m=document.querySelector("#tmm-landing .tmm-menu");if(!m)return;' +
  'm.addEventListener("click",function(e){if(e.target.closest("a"))m.open=false});' +
  'document.addEventListener("click",function(e){if(m.open&&!m.contains(e.target))m.open=false});' +
  'document.addEventListener("keydown",function(e){if(e.key==="Escape"&&m.open){m.open=false;m.querySelector("summary").focus()}})})();</script>';

// Mobile booking bar: shows after the first screen, hides near the CTA and the footer.
const STICKY_JS =
  '<script>(function(){var s=document.getElementById("tmm-stickyCta");if(!s)return;var b=0,seen=[];' +
  'function u(){s.classList.toggle("tmm-on",window.scrollY>520&&!b)}' +
  'if("IntersectionObserver"in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){var i=seen.indexOf(e.target);' +
  'if(e.isIntersecting&&i<0)seen.push(e.target);if(!e.isIntersecting&&i>-1)seen.splice(i,1)});b=seen.length;u()});' +
  'document.querySelectorAll(".tmm-cta-band,#tmm-landing footer").forEach(function(t){io.observe(t)})}' +
  'window.addEventListener("scroll",u,{passive:true});u()})();</script>';

function crumbs(items) {
  return (
    '<nav class="tmm-crumbs" aria-label="Breadcrumb">' +
    items
      .map(([href, label], i) =>
        i === items.length - 1 ? `<span aria-current="page">${esc(label)}</span>` : `<a href="${href}">${esc(label)}</a><span aria-hidden="true">/</span>`
      )
      .join("") +
    "</nav>"
  );
}

function breadcrumbLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([href, label], i) => ({ "@type": "ListItem", position: i + 1, name: label, item: SITE + href })),
  };
}

function faqHtml(t, faq) {
  if (!faq || !faq.length) return "";
  return (
    '<section class="tmm-faq"><div class="tmm-wrap tmm-faq-grid"><h2>' +
    esc(t.faq) +
    "</h2><div>" +
    faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("") +
    "</div></div></section>"
  );
}

function faqLd(faq, url, lang) {
  if (!faq || !faq.length) return null;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    inLanguage: lang,
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

/**
 * Renders a full HTML page.
 * opts: lang, path, title, description, alternates [[lang, path]], ogImage, ogType,
 *       crumbs [[href,label]], hero {h1, lead, meta, ctas}, body (html), faq [[q,a]],
 *       related [[href,label]], ld (array of extra JSON-LD nodes), noCta
 */
function renderPage(shared, o) {
  // o.t: strings for languages outside T (site/intl.js); o.langSwitch: their switch markup.
  const t = o.t || T[o.lang];
  const url = SITE + o.path;
  const alternates = o.alternates && o.alternates.length ? o.alternates : [];
  const otherLang = alternates.find(([l]) => l !== o.lang && l !== "x-default");
  const ogImage = o.ogImage || `${SITE}/${o.lang === "bg" ? "og-image.png" : "og-image-en.png"}`;

  const graph = [
    {
      "@type": o.pageType || "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: o.title,
      description: o.description,
      inLanguage: o.lang,
      isPartOf: { "@id": `${SITE}/#website` },
      publisher: { "@id": `${SITE}/#organization` },
    },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "TapMyMenu" },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "TapMyMenu",
      url: `${SITE}/`,
      logo: `${SITE}/icon-512.png`,
      telephone: "+359878780915",
      email: "office@tapmy.menu",
      areaServed: { "@type": "Country", name: "Bulgaria" },
      sameAs: SOCIAL.map((x) => x.url),
    },
  ];
  if (o.crumbs) graph.push(breadcrumbLd(o.crumbs));
  const fq = faqLd(o.faq, url, o.lang);
  if (fq) graph.push(fq);
  for (const node of o.ld || []) graph.push(node);

  const head = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
    `<title>${esc(o.title)}</title>`,
    `<meta name="description" content="${esc(o.description)}">`,
    `<meta name="robots" content="${o.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}">`,
    `<link rel="canonical" href="${url}">`,
    ...alternates.map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE + p}">`),
    '<meta name="theme-color" content="#132620"><meta name="color-scheme" content="dark">',
    `<meta property="og:type" content="${o.ogType || "website"}">`,
    '<meta property="og:site_name" content="TapMyMenu">',
    `<meta property="og:title" content="${esc(o.title)}">`,
    `<meta property="og:description" content="${esc(o.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${esc(ogImage)}">`,
    `<meta property="og:locale" content="${LOCALES[o.lang] || "bg_BG"}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(o.title)}">`,
    `<meta name="twitter:description" content="${esc(o.description)}">`,
    `<meta name="twitter:image" content="${esc(ogImage)}">`,
    shared.iconLinks,
    shared.fontLinks,
    `<style>${shared.landingCss}${PAGE_CSS}</style>`,
    ldJson({ "@context": "https://schema.org", "@graph": graph }),
  ].join("");

  const nav = t.nav
    .map(([href, label]) => `<a href="${href}"${href === o.path ? ' aria-current="page"' : ""}>${esc(label)}</a>`)
    .join("");
  const enHome = !otherLang && o.lang === "bg" ? ["en", "/en/"] : null;
  const switchTo = otherLang || enHome;
  const langSwitch = o.langSwitch != null
    ? o.langSwitch
    : switchTo
    ? `<div class="tmm-lang" role="group" aria-label="${t.langLabel}">` +
      (o.lang === "bg"
        ? `<a href="${o.path}" aria-current="page" lang="bg">БГ</a><a href="${switchTo[1]}" hreflang="en" lang="en">EN</a>`
        : `<a href="${switchTo[1]}" hreflang="bg" lang="bg">БГ</a><a href="${o.path}" aria-current="page" lang="en">EN</a>`) +
      "</div>"
    : "";

  const header =
    `<div class="tmm-announce">${esc(t.announce)}<a href="${t.bookHref}">${esc(t.announceLink)}</a></div>` +
    '<header><div class="tmm-wrap tmm-bar">' +
    `<a class="tmm-logo" href="${t.home}" aria-label="TapMyMenu">${LOGO_SVG}Tap<b>My</b>Menu</a>` +
    `<nav class="tmm-nav" aria-label="Main">${nav}</nav>` +
    `<div class="tmm-bar-right">${langSwitch}<a class="tmm-btn tmm-small" href="${t.bookHref}">${esc(t.book)}</a>` +
    // Mobile hamburger menu (styles in the landing CSS, public/index.html).
    `<details class="tmm-menu"><summary aria-label="${esc(t.menu)}"><span class="tmm-burger" aria-hidden="true"></span></summary>` +
    `<div class="tmm-menu-panel"><nav aria-label="Mobile">${nav}` +
    `<span class="tmm-menu-cta"><a class="tmm-btn" href="${t.bookHref}">${esc(t.book)}</a></span></nav></div></details>` +
    "</div></div></header>" +
    MENU_JS;

  const hero = o.hero
    ? '<section class="tmm-page-hero"><div class="tmm-wrap">' +
      (o.crumbs ? crumbs(o.crumbs) : "") +
      `<h1>${esc(o.hero.h1)}</h1>` +
      (o.hero.lead ? `<p class="tmm-lead">${esc(o.hero.lead)}</p>` : "") +
      (o.hero.meta ? `<p class="tmm-meta">${o.hero.meta}</p>` : "") +
      (o.hero.ctas
        ? '<div class="tmm-hero-cta">' +
          o.hero.ctas.map(([href, label, ghost]) => `<a class="tmm-btn${ghost ? " tmm-ghost" : ""}" href="${href}">${esc(label)}</a>`).join("") +
          "</div>"
        : "") +
      "</div></section>"
    : "";

  const cta = o.noCta
    ? ""
    : '<section class="tmm-cta-band"><div class="tmm-wrap"><div class="tmm-cta-box"><div>' +
      `<h2>${esc(t.ctaTitle)}</h2><p>${esc(t.ctaText)}</p></div>` +
      `<a class="tmm-btn" href="${t.bookHref}">${esc(t.ctaBtn)}</a></div></div></section>`;

  const related =
    o.related && o.related.length
      ? '<section class="tmm-related"><div class="tmm-wrap"><h2>' +
        esc(t.seeAlso || (o.lang === "bg" ? "Вижте също" : "See also")) +
        "</h2><ul>" +
        o.related.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join("") +
        "</ul></div></section>"
      : "";

  const companyLine = [COMPANY.legalName, COMPANY.eik ? `${t.eik} ${COMPANY.eik}` : ""].filter(Boolean).join(" · ");
  // Same markup and classes as the homepage footer (public/index.html), so both look identical.
  const footer =
    "<footer><div class=\"tmm-wrap\">" +
    '<div class="tmm-foot">' +
    `<a class="tmm-logo" href="${t.home}" aria-label="TapMyMenu">${LOGO_SVG}Tap<b>My</b>Menu</a>` +
    '<div class="tmm-foot-contacts">' +
    `<div><span>${esc(t.phone)}</span><a href="tel:+359878780915">+359 878 780 915</a></div>` +
    `<div><span>Viber</span><a href="viber://chat?number=%2B359878780915">${esc(t.message)}</a></div>` +
    '<div><span>Email</span><a href="mailto:office@tapmy.menu">office@tapmy.menu</a></div>' +
    SOCIAL.map((x) => `<div><span>${x.name}</span><a href="${x.url}" target="_blank" rel="noopener">${esc(x.handle)}</a></div>`).join("") +
    "</div></div>" +
    '<div class="tmm-foot-links">' +
    `<div><h3>${esc(t.products)}</h3><ul>${t.productLinks.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join("")}</ul></div>` +
    `<div><h3>${esc(t.company)}</h3><ul>${t.companyLinks.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join("")}</ul></div>` +
    `<div><h3>${esc(t.where)}</h3><p class="tmm-foot-area">${esc(t.area)}</p><ul>${t.townLinks.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join("")}</ul></div>` +
    "</div>" +
    `<p class="tmm-copy">© ${new Date().getFullYear()} TapMyMenu${companyLine ? ` · ${esc(companyLine)}` : ""}</p>` +
    "</div></footer>" +
    `<div class="tmm-sticky-cta" id="tmm-stickyCta"><a class="tmm-btn" href="${t.bookHref}">${esc(t.ctaBtn)}</a>` +
    `<a class="tmm-call" href="tel:+359878780915" aria-label="${esc(t.call)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/></svg></a></div>` +
    STICKY_JS +
    // Google Analytics 4 + cookie banner (public/tmm-analytics.js); loads Google only after consent.
    '<script src="/tmm-analytics.js" defer></script>';

  return (
    `<!DOCTYPE html><html lang="${o.lang}"><head>${head}</head><body>` +
    `<div id="tmm-landing">${header}<main id="tmm-top" class="tmm-page-main">${hero}${o.body || ""}${faqHtml(t, o.faq)}${related}${cta}${o.afterFaq || ""}</main>${footer}</div>` +
    "</body></html>"
  );
}

module.exports = { renderPage, SITE, T, COMPANY, SOCIAL };
