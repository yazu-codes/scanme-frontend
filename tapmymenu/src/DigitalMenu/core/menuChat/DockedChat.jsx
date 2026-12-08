import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./dockedChat.css";
import { getLocaleCookie } from "../cookieUtils";

// The docked AI chat: always at the bottom of the screen, under any theme.
// It shows the starter questions, the latest answer (clamped to 3 lines, with
// "more"), the dishes the agent named as tappable chips, how many dishes the
// filtered menu shows, and the input. State lives in useMenuChat.
//
// It takes its look from the theme underneath: every theme sets the page
// background on <body> and its typeface on its <main>, so the bar reads those
// and picks dark or light text to match. No theme has to know about it.

const STRINGS = {
  bg: {
    region: "Асистент за менюто",
    placeholder: "Попитайте за менюто…",
    send: "Изпрати",
    thinking: "Търся в менюто…",
    error: "Не успях да отговоря. Опитайте отново.",
    more: "Още",
    ideas: "Идеи за въпроси",
    starters: ["Какво препоръчвате?", "Нещо леко", "Вегетарианско", "Без глутен"],
    showing: (n) => (n === 1 ? "Показано е 1 ястие" : `Показани са ${n} ястия`),
    showAll: "Цялото меню",
  },
  en: {
    region: "Menu assistant",
    placeholder: "Ask about the menu…",
    send: "Send",
    thinking: "Looking through the menu…",
    error: "I couldn't answer that. Please try again.",
    more: "More",
    ideas: "Question ideas",
    starters: ["What do you recommend?", "Something light", "Vegetarian", "Gluten-free"],
    showing: (n) => (n === 1 ? "Showing 1 dish" : `Showing ${n} dishes`),
    showAll: "Whole menu",
  },
};

// "rgb(12, 34, 56)" / "rgba(...)" -> [r, g, b, a] or null.
function parseRgb(css) {
  const m = String(css || "").match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(",").map((x) => parseFloat(x));
  return [r, g, b, a];
}

// Reads the theme's page colour and typeface into CSS variables for the bar.
function readThemeLook() {
  const body = parseRgb(getComputedStyle(document.body).backgroundColor);
  const html = parseRgb(getComputedStyle(document.documentElement).backgroundColor);
  const bg = body && body[3] > 0 ? body : html && html[3] > 0 ? html : [253, 252, 249, 1];
  const [r, g, b] = bg;
  const dark = (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.5;
  const fg = dark ? "245, 241, 234" : "26, 26, 26";
  const main = document.querySelector("main") || document.body;
  return {
    "--tmm-dock-bg": `rgb(${r}, ${g}, ${b})`,
    "--tmm-dock-fg": `rgb(${fg})`,
    "--tmm-dock-muted": `rgba(${fg}, 0.62)`,
    "--tmm-dock-line": `rgba(${fg}, 0.16)`,
    "--tmm-dock-field": dark ? "rgba(255, 255, 255, 0.07)" : "#ffffff",
    "--tmm-dock-send-fg": `rgb(${r}, ${g}, ${b})`,
    "--tmm-dock-font": getComputedStyle(main).fontFamily || "inherit",
  };
}

export default function DockedChat({ chat }) {
  const strings = STRINGS[getLocaleCookie() === "bg" ? "bg" : "en"];
  const { reply, sending, error, filterCount, ask, pick, clear } = chat;
  const [text, setText] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);
  const [look, setLook] = useState(null);
  // A theme's dish card or drawer, or the language / QR sheet, is open:
  // the bar steps out of the way. Themes lock page scrolling while a card is
  // open (usePanelScrollLock); the sheets set html.tmm-sheet-open.
  const [covered, setCovered] = useState(false);
  const barRef = useRef(null);
  const replyRef = useRef(null);

  // Follow the theme's look, including when it sets the page colour after us.
  useEffect(() => {
    const update = () => {
      setLook(readThemeLook());
      setCovered(
        document.body.style.overflowY === "hidden" ||
          document.body.style.overflow === "hidden" ||
          document.documentElement.classList.contains("tmm-sheet-open")
      );
    };
    update();
    const mo = new MutationObserver(update);
    mo.observe(document.body, { attributes: true, attributeFilter: ["style", "class"] });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "class"] });
    const t = setTimeout(update, 400);
    return () => {
      mo.disconnect();
      clearTimeout(t);
    };
  }, []);

  // A new answer starts collapsed.
  useEffect(() => setExpanded(false), [reply]);

  // Show "more" only when the answer is actually cut off.
  useLayoutEffect(() => {
    const el = replyRef.current;
    setClamped(Boolean(el) && !expanded && el.scrollHeight > el.clientHeight + 1);
  }, [reply, expanded]);

  // Leave room under the page for the bar, and tell other fixed widgets how
  // tall it is (--tmm-dock-h) so they can sit above it.
  useEffect(() => {
    const el = barRef.current;
    if (!el) return undefined;
    const root = document.documentElement;
    const prevPadding = document.body.style.paddingBottom;
    const apply = () => {
      const h = el.offsetHeight;
      document.body.style.paddingBottom = `${h}px`;
      root.style.setProperty("--tmm-dock-h", `${h}px`);
    };
    apply();
    root.classList.add("tmm-docked");
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(apply) : null;
    if (ro) ro.observe(el);
    return () => {
      if (ro) ro.disconnect();
      document.body.style.paddingBottom = prevPadding;
      root.style.removeProperty("--tmm-dock-h");
      root.classList.remove("tmm-docked");
    };
  }, []);

  // Keep the bar above the on-screen keyboard where the browser only shrinks
  // the visual viewport (Android Chrome, older WebViews). Written to the DOM
  // directly so typing never re-renders the bar mid-composition.
  useEffect(() => {
    const vv = window.visualViewport;
    const el = barRef.current;
    if (!vv || !el) return undefined;
    const update = () => {
      el.style.bottom = `${Math.max(0, window.innerHeight - vv.height - vv.offsetTop)}px`;
    };
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, []);

  function submit(e) {
    if (e) e.preventDefault();
    const q = text.trim();
    if (!q || sending) return;
    ask(q);
    setText("");
  }

  const dishes = reply ? reply.parts.filter((p) => p.type === "item") : [];

  return (
    <div
      className={`tmm-dock${covered ? " is-covered" : ""}`}
      ref={barRef}
      role="region"
      aria-label={strings.region}
      aria-hidden={covered || undefined}
      style={look || undefined}
    >
      <div className="tmm-dock-inner">
        {sending ? (
          <p className="tmm-dock-status" aria-live="polite">{strings.thinking}</p>
        ) : error ? (
          <p className="tmm-dock-status" aria-live="polite">{strings.error}</p>
        ) : reply ? (
          <div className="tmm-dock-answer" aria-live="polite">
            <p ref={replyRef} className={`tmm-dock-reply${expanded ? "" : " is-clamped"}`}>
              {reply.parts.map((p, i) =>
                p.type === "text" ? (
                  <span key={i}>{p.value}</span>
                ) : (
                  <button key={i} type="button" className="tmm-dock-dish-inline" onClick={() => pick(p.item)}>
                    {p.item.name}
                  </button>
                )
              )}
            </p>
            {clamped ? (
              <button type="button" className="tmm-dock-more" onClick={() => setExpanded(true)}>
                {strings.more}
              </button>
            ) : null}
            {dishes.length > 0 ? (
              <div className="tmm-dock-chips">
                {dishes.map((p, i) => (
                  <button key={i} type="button" className="tmm-dock-chip" onClick={() => pick(p.item)}>
                    {p.item.name}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="tmm-dock-chips" aria-label={strings.ideas}>
            {strings.starters.map((s) => (
              <button key={s} type="button" className="tmm-dock-chip" onClick={() => ask(s, "new")}>
                {s}
              </button>
            ))}
          </div>
        )}

        {filterCount > 0 ? (
          <div className="tmm-dock-filter">
            <span>{strings.showing(filterCount)}</span>
            <button type="button" onClick={clear}>{strings.showAll}</button>
          </div>
        ) : null}

        <form className="tmm-dock-form" onSubmit={submit}>
          <input
            className="tmm-dock-input"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={strings.placeholder}
            aria-label={strings.placeholder}
            enterKeyHint="send"
            autoComplete="off"
            maxLength={300}
          />
          <button className="tmm-dock-send" type="submit" disabled={!text.trim() || sending} aria-label={strings.send}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
