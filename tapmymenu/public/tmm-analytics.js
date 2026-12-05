/*
 * TapMyMenu site analytics (Google Analytics 4) with a slim cookie notice.
 *
 * Owner's choice (Dec 2026): analytics is ON by default and visitors can opt out.
 * - GA4 loads on the first page view (analytics cookies on; ads storage, ad user
 *   data and ad personalisation stay denied).
 * - A one-line notice at the bottom says so, with "OK" and "Opt out".
 *   The choice is kept in localStorage ("tmm-consent": "granted" | "denied");
 *   the "Cookies" link in the footer reopens it.
 * - Opt out: sets Google's official window['ga-disable-<ID>'] flag, deletes the
 *   _ga cookies and never loads GA again in that browser.
 * - Events:
 *     generate_lead   booking form sent (method: form) or Calendly visit booked (method: calendly)
 *     click_book      any "Book a visit" link
 *     click_call      phone links
 *     click_viber     Viber links
 *     click_email     email links
 *     click_demo      the "See a live menu" button in the hero
 * - Used by the landing page (public/index.html) and the content pages (site/layout.js).
 *   Client menu pages (React app) don't load it.
 */
(function () {
  "use strict";
  var GA_ID = "G-YZ67QGWQ55";
  var KEY = "tmm-consent";
  var bg = (document.documentElement.lang || "bg").slice(0, 2) !== "en";
  var T = bg
    ? {
        text: "Продължавайки, приемате основни аналитични бисквитки, с които нашият стартъп разбира кои страници са полезни.",
        yes: "Разбрах",
        no: "Откажи",
        off: "Аналитичните бисквитки са изключени.",
        on: "Включи отново",
        link: "Бисквитки",
        more: "Повече",
        privacy: "/privacy",
      }
    : {
        text: "By continuing, you accept basic analytics cookies that help our startup see which pages are useful.",
        yes: "OK",
        no: "Opt out",
        off: "Analytics cookies are switched off.",
        on: "Switch back on",
        link: "Cookies",
        more: "More",
        privacy: "/en/privacy",
      };

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  var loaded = false;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function load() {
    if (loaded) return;
    loaded = true;
    window["ga-disable-" + GA_ID] = false;
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    gtag("js", new Date());
    gtag("config", GA_ID);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }

  function optOut() {
    window["ga-disable-" + GA_ID] = true;
    var host = location.hostname;
    var domains = ["", host, "." + host, "." + host.split(".").slice(-2).join(".")];
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (!/^_ga/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + "=; Max-Age=0; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }

  // Public helper: only sends while analytics is on.
  window.tmmTrack = function (name, params) {
    if (loaded && !window["ga-disable-" + GA_ID]) gtag("event", name, params || {});
  };

  // ---------- notice ----------
  var bar = null;
  function hideBar() {
    if (bar) { bar.remove(); bar = null; }
  }
  function showBar() {
    hideBar();
    var off = getChoice() === "denied";
    bar = document.createElement("div");
    bar.className = "tmm-consent";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", T.link);
    bar.innerHTML =
      '<p class="tmm-consent-text"></p><div class="tmm-consent-btns">' +
      '<button type="button" class="tmm-consent-no"></button>' +
      '<button type="button" class="tmm-consent-yes"></button></div>';
    var p = bar.querySelector("p");
    p.textContent = (off ? T.off : T.text) + " ";
    var more = document.createElement("a");
    more.href = T.privacy;
    more.textContent = T.more;
    p.appendChild(more);
    var no = bar.querySelector(".tmm-consent-no");
    var yes = bar.querySelector(".tmm-consent-yes");
    if (off) {
      no.remove();
      yes.textContent = T.on;
    } else {
      no.textContent = T.no;
      yes.textContent = T.yes;
    }
    no.addEventListener("click", function () {
      setChoice("denied");
      optOut();
      hideBar();
    });
    yes.addEventListener("click", function () {
      setChoice("granted");
      hideBar();
      load();
    });
    (document.getElementById("tmm-landing") || document.body).appendChild(bar);
  }

  // Footer link to change the choice later.
  function addFooterLink() {
    var copy = document.querySelector("#tmm-landing footer .tmm-copy");
    if (!copy || copy.querySelector(".tmm-consent-link")) return;
    var a = document.createElement("button");
    a.type = "button";
    a.className = "tmm-consent-link";
    a.textContent = T.link;
    a.addEventListener("click", showBar);
    copy.appendChild(document.createTextNode(" · "));
    copy.appendChild(a);
  }

  // ---------- events ----------
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var where = { page_path: location.pathname, link_text: (a.textContent || "").trim().slice(0, 60) };
    if (/^tel:/i.test(href)) window.tmmTrack("click_call", where);
    else if (/^viber:/i.test(href)) window.tmmTrack("click_viber", where);
    else if (/^mailto:/i.test(href)) window.tmmTrack("click_email", where);
    else if (/#tmm-book$/.test(href)) window.tmmTrack("click_book", where);
    else if (a.classList.contains("tmm-demo")) window.tmmTrack("click_demo", where);
  });

  // Calendly sends a postMessage when a visit is booked in the embedded widget.
  window.addEventListener("message", function (e) {
    if (!/^https:\/\/([a-z0-9-]+\.)?calendly\.com$/.test(e.origin)) return;
    if (e.data && e.data.event === "calendly.event_scheduled") {
      window.tmmTrack("generate_lead", { method: "calendly", page_path: location.pathname });
    }
  });

  // ---------- start ----------
  function start() {
    addFooterLink();
    var c = getChoice();
    if (c === "denied") { optOut(); return; }
    load();
    if (c !== "granted") showBar();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
