"use strict";

// Router for the content pages. server.js calls site.handle(path) before it
// treats an address as a client menu, so these names can never be used as a
// menu's url name: roomservice, clients, klienti, prices, ceni, rumsarvis,
// nfc-menu, qr-menu, wooden-menus, restaurants, privacy, blog, en, sq, el.

const { renderPage, SITE, T, COMPANY } = require("./layout");
const { PAGES, LABELS } = require("./pages");
const { POSTS } = require("./blog");
const { loadClients, clientsPage } = require("./clients");
const { esc } = require("./util");
const { createIntl } = require("./intl");

const REDIRECTS = {
  "/klienti": "/clients",
  "/ceni": "/prices",
  "/rumsarvis": "/roomservice",
  "/room-service": "/roomservice",
  "/en/room-service": "/en/roomservice",
  "/darveni-menyuta": "/wooden-menus",
  "/en/blog": "/blog",
  // Thin pages folded into stronger ones (their content is now a section there).
  "/menyu-pool-bar": "/digitalno-menyu-hotel",
  "/menyu-spa-tsentar": "/digitalno-menyu-hotel",
  "/menyu-lobi-bar": "/digitalno-menyu-hotel",
  "/menyu-vino-bar": "/digitalno-menyu-bar",
  "/menyu-pab-biraria": "/digitalno-menyu-bar",
  "/menyu-svatbi-sabitiya": "/restaurants",
  "/bezkontaktno-menyu": "/nfc-menu",
};

const pathFor = (lang, slug) => (lang === "en" ? `/en/${slug}` : `/${slug}`);
const alternatesFor = (slug) => [
  ["bg", `/${slug}`],
  ["en", `/en/${slug}`],
  ["x-default", `/${slug}`],
];
const homeCrumb = (lang) => [T[lang].home, T[lang].crumbHome];

const prose = (html) => `<section class="tmm-prose-wrap"><div class="tmm-wrap"><div class="tmm-prose">${html}</div></div></section>`;

// Pages without an English version (Bulgarian-only search terms, site/segments.js).
const hasLang = (slug, lang) => lang === "bg" || !PAGES[slug] || Boolean(PAGES[slug].en);
const pageAlternates = (slug) => (hasLang(slug, "en") && !PAGES[slug].enNoindex ? alternatesFor(slug) : []);

function relatedLinks(lang, slugs) {
  return (slugs || []).filter((s) => hasLang(s, lang)).map((s) => [s === "blog" ? "/blog" : pathFor(lang, s), LABELS[lang][s] || s]);
}

const BG_MONTHS = ["януари", "февруари", "март", "април", "май", "юни", "юли", "август", "септември", "октомври", "ноември", "декември"];
const bgDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${BG_MONTHS[m - 1]} ${y} г.`;
};
const readingMinutes = (html) => Math.max(2, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200));

function createSite({ RAW, getOwners, getMenu }) {
  const grab = (re) => (RAW.match(re) || []).join("");
  const shared = {
    landingCss: (RAW.match(/<style id="tmm-landing-css">([\s\S]*?)<\/style>/) || [, ""])[1],
    fontLinks: grab(/<link[^>]+fonts\.(?:googleapis|gstatic)\.com[^>]*>/g),
    iconLinks: grab(/<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*>/g),
  };
  if (!shared.landingCss) throw new Error("site: landing CSS not found in index.html");
  // Albania and Greece (/sq/, /el/, /en/albania, /en/greece): see site/intl.js.
  const intl = createIntl(shared, renderPage);

  function productPage(slug, lang) {
    const page = PAGES[slug];
    const c = page[lang];
    const t = T[lang];
    const second = slug === "prices" ? [pathFor(lang, "roomservice"), LABELS[lang].roomservice, true] : [pathFor(lang, "prices"), LABELS[lang].prices, true];
    const controller = [COMPANY.legalName || "TapMyMenu", COMPANY.eik ? `${t.eik} ${COMPANY.eik}` : ""].filter(Boolean).join(", ");
    const body = c.body.replace(/\{\{CONTROLLER\}\}/g, esc(controller));
    return renderPage(shared, {
      lang,
      path: pathFor(lang, slug),
      title: c.title,
      description: c.description,
      alternates: pageAlternates(slug),
      noindex: lang === "en" && Boolean(page.enNoindex),
      crumbs: [homeCrumb(lang), [pathFor(lang, slug), LABELS[lang][slug]]],
      hero: { h1: c.h1, lead: c.lead, ctas: page.plain ? null : [[t.bookHref, t.ctaBtn], second] },
      body: prose(body),
      faq: c.faq,
      related: relatedLinks(lang, c.related),
      noCta: !!page.plain,
      ld: page.service
        ? [
            {
              "@type": "Service",
              "@id": `${SITE}${pathFor(lang, slug)}#service`,
              name: page.service[lang],
              serviceType: page.service[lang],
              url: `${SITE}${pathFor(lang, slug)}`,
              provider: { "@id": `${SITE}/#organization` },
              areaServed: page.areaServed ? page.areaServed : { "@type": "Country", name: "Bulgaria" },
            },
          ]
        : [],
    });
  }

  async function clients(lang) {
    const list = await loadClients(getOwners, getMenu);
    const p = clientsPage(lang, list);
    return renderPage(shared, {
      lang,
      path: pathFor(lang, "clients"),
      title: p.title,
      description: p.description,
      alternates: alternatesFor("clients"),
      pageType: "CollectionPage",
      crumbs: [homeCrumb(lang), [pathFor(lang, "clients"), p.crumb]],
      hero: { h1: p.h1, lead: p.lead, meta: p.meta },
      body: p.body,
      related: relatedLinks(lang, ["restaurants", "roomservice", "wooden-menus", "prices"]),
      ld: p.ld,
    });
  }

  function blogIndex() {
    const cards = POSTS.map(
      (p) =>
        `<a class="tmm-post" href="/blog/${p.slug}"><small>${esc(bgDate(p.date))} · ${readingMinutes(p.body)} мин. четене</small>` +
        `<h2>${esc(p.h1)}</h2><p>${esc(p.description)}</p></a>`
    ).join("");
    return renderPage(shared, {
      lang: "bg",
      path: "/blog",
      title: "Блог за ресторанти и хотели | TapMyMenu",
      description:
        "Практични статии за собственици на ресторанти и хотели: алергени в менюто, отзиви в Google, QR и NFC менюта, рум сървис и менюта за туристи.",
      pageType: "CollectionPage",
      crumbs: [homeCrumb("bg"), ["/blog", "Блог"]],
      hero: {
        h1: "Блог",
        lead: "Практични статии за собственици и управители на ресторанти и хотели: как да продавате повече, да получавате повече отзиви и да обслужвате гостите на техния език.",
      },
      body: `<section class="tmm-prose-wrap"><div class="tmm-wrap"><div class="tmm-posts">${cards}</div></div></section>`,
      ld: [
        {
          "@type": "Blog",
          "@id": `${SITE}/blog#blog`,
          name: "Блог на TapMyMenu",
          url: `${SITE}/blog`,
          inLanguage: "bg",
          publisher: { "@id": `${SITE}/#organization` },
          blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.h1, url: `${SITE}/blog/${p.slug}`, datePublished: p.date })),
        },
      ],
    });
  }

  function blogPost(post) {
    const sources = post.sources && post.sources.length
      ? '<h2>Източници</h2><ul>' +
        post.sources.map(([label, url]) => `<li><a href="${esc(url)}" rel="noopener" target="_blank">${esc(label)}</a></li>`).join("") +
        "</ul>"
      : "";
    const others = POSTS.filter((p) => p.slug !== post.slug).slice(0, 4).map((p) => [`/blog/${p.slug}`, p.h1]);
    const url = `${SITE}/blog/${post.slug}`;
    return renderPage(shared, {
      lang: "bg",
      path: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      ogType: "article",
      crumbs: [homeCrumb("bg"), ["/blog", "Блог"], [`/blog/${post.slug}`, post.h1]],
      hero: { h1: post.h1, lead: post.lead, meta: `${esc(bgDate(post.date))} · ${readingMinutes(post.body)} мин. четене · Екипът на TapMyMenu` },
      body: prose(post.body + sources),
      related: others,
      ld: [
        {
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: post.h1,
          description: post.description,
          datePublished: post.date,
          dateModified: post.updated || post.date,
          inLanguage: "bg",
          mainEntityOfPage: url,
          image: `${SITE}/og-image.png`,
          author: { "@id": `${SITE}/#organization` },
          publisher: { "@id": `${SITE}/#organization` },
        },
      ],
    });
  }

  // Returns {redirect} | {html, status, cache} | null (not a site page).
  async function handle(path) {
    const local = intl.handle(path);
    if (local) return local;
    if (REDIRECTS[path]) return { redirect: REDIRECTS[path] };
    if (path.length > 1 && path.endsWith("/") && path !== "/en/") {
      const bare = path.replace(/\/+$/, "");
      if (REDIRECTS[bare] || isPage(bare)) return { redirect: REDIRECTS[bare] || bare };
    }
    const m = path.match(/^\/(?:(en)\/)?([a-z-]+)$/);
    if (m) {
      const lang = m[1] ? "en" : "bg";
      const slug = m[2];
      if (PAGES[slug] && hasLang(slug, lang)) return { html: productPage(slug, lang), status: 200, cache: "public, max-age=600" };
      if (slug === "clients") return { html: await clients(lang), status: 200, cache: "public, max-age=300" };
      if (slug === "blog" && lang === "bg") return { html: blogIndex(), status: 200, cache: "public, max-age=600" };
    }
    const b = path.match(/^\/blog\/([a-z0-9-]+)$/);
    if (b) {
      const post = POSTS.find((p) => p.slug === b[1]);
      if (post) return { html: blogPost(post), status: 200, cache: "public, max-age=600" };
      return { redirect: "/blog" };
    }
    return null;
  }

  function isPage(path) {
    if (intl.isPage(path)) return true;
    const m = path.match(/^\/(?:(en)\/)?([a-z-]+)$/);
    if (m && ((PAGES[m[2]] && hasLang(m[2], m[1] ? "en" : "bg")) || m[2] === "clients" || (m[2] === "blog" && !m[1]))) return true;
    return /^\/blog\/[a-z0-9-]+$/.test(path);
  }

  // For sitemap.xml: [{path, alternates?}]
  function urls() {
    const out = [];
    for (const slug of [...Object.keys(PAGES), "clients"]) {
      if (!hasLang(slug, "en") || (PAGES[slug] && PAGES[slug].enNoindex)) {
        out.push({ path: `/${slug}` });
        continue;
      }
      out.push({ path: `/${slug}`, alternates: alternatesFor(slug) });
      out.push({ path: `/en/${slug}`, alternates: alternatesFor(slug) });
    }
    out.push({ path: "/blog" });
    for (const p of POSTS) out.push({ path: `/blog/${p.slug}`, lastmod: p.updated || p.date });
    out.push(...intl.urls());
    return out;
  }

  // For llms.txt
  function llmsSection() {
    const lines = ["", "## Pages", ...Object.keys(PAGES).map((s) => (PAGES[s].en ? `- [${PAGES[s].en.h1}](${SITE}/en/${s}) · [BG](${SITE}/${s})` : `- [${PAGES[s].bg.h1}](${SITE}/${s}) (BG)`))];
    lines.push(`- [Clients](${SITE}/en/clients) · [BG](${SITE}/clients)`);
    lines.push("", "## Blog (Bulgarian)", ...POSTS.map((p) => `- [${p.h1}](${SITE}/blog/${p.slug}): ${p.description}`));
    return lines.join("\n") + intl.llmsSection();
  }

  return { handle, urls, llmsSection, isPage };
}

module.exports = { createSite };
