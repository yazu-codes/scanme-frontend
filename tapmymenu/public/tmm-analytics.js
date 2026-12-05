/*
 * TapMyMenu site analytics (Google Analytics 4) with a cookie-consent banner.
 *
 * - Nothing is loaded from Google until the visitor clicks "Accept"
 *   (consent mode "basic"). Ads storage/personalisation stay denied.
 * - The choice is remembered in localStorage ("tmm-consent": "granted" | "denied")
 *   and can be changed from the "Cookies" link added to the footer.
 * - Events sent after consent:
 *     generate_lead   booking form sent (method: form) or Calendly visit booked (method: calendly)
 *     click_book      any "Book a visit" link
 *     click_call      phone links
 *     click_viber     Viber links
 *     click_email     email links
 *   Mark generate_lead (and optionally click_call / click_viber) as key events in GA4.
 * - Used by the landing page (public/index.html) and the content pages (site/layout.js).
 *   Menu pages (the React app) don't load it.
 */
(function () {
  "use strict";
  var GA_ID = "G-YZ67QGWQ55";
  var KEY = "tmm-consent";
  var bg = (document.documentElement.lang || "bg").slice(0, 2) !== "en";
  var T = bg
    ? {
        text: "Използваме бисквитки на Google Analytics, за да разберем кои страници са полезни. Включват се само ако приемете.",
        yes: "Приемам",
        no: "Отказвам",
        link: "Бисквитки",
      }
    : {
        text: "We use Google Analytics cookies to understand which pages are useful. They are only switched on if you accept.",
        yes: "Accept",
        no: "Decline",
        link: "Cookies",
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

  // Public helper: only sends when the visitor has accepted.
  window.tmmTrack = function (name, params) {
    if (loaded) gtag("event", name, params || {});
  };

  // ---------- banner ----------
  var banner = null;
  function hideBanner() {
    if (banner) { banner.remove(); banner = null; }
  }
  function showBanner() {
    if (banner) return;
    banner = document.createElement("div");
    banner.className = "tmm-consent";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", T.link);
    banner.innerHTML =
      '<p class="tmm-consent-text"></p>' +
      '<div class="tmm-consent-btns"><button type="button" class="tmm-btn tmm-ghost" data-v="denied"></button>' +
      '<button type="button" class="tmm-btn" data-v="granted"></button></div>';
    banner.querySelector("p").textContent = T.text;
    banner.querySelector('[data-v="denied"]').textContent = T.no;
    banner.querySelector('[data-v="granted"]').textContent = T.yes;
    banner.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-v]");
      if (!b) return;
      var v = b.getAttribute("data-v");
      setChoice(v);
      hideBanner();
      if (v === "granted") load();
      // Turning analytics off after it was on: stop sending and reload clean.
      else if (loaded) location.reload();
    });
    (document.getElementById("tmm-landing") || document.body).appendChild(banner);
  }

  // Footer link to change the choice later.
  function addFooterLink() {
    var copy = document.querySelector("#tmm-landing footer .tmm-copy");
    if (!copy || copy.querySelector(".tmm-consent-link")) return;
    var a = document.createElement("button");
    a.type = "button";
    a.className = "tmm-consent-link";
    a.textContent = T.link;
    a.addEventListener("click", showBanner);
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
    if (c === "granted") load();
    else if (c !== "denied") showBanner();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
