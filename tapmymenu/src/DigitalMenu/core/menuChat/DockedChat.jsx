import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./dockedChat.css";
import { getLocaleCookie } from "../cookieUtils";
import { formatPrice } from "../utils";
import { isGuestScroll } from "./dockScroll";

// The docked AI chat: always at the bottom of the screen, under any theme.
// It shows the starter questions, the latest answer (clamped to 3 lines, with
// "more"), the dishes the agent named as tappable chips with their price, a
// stepper through the suggested dishes ("‹ 1 / 3 ›") and the input. The menu
// is never filtered: suggested dishes get a ✦ mark where they sit on the page.
// While the guest scrolls down the menu the answer and chips fold away, leaving
// the stepper and the input; they come back on scroll up, on a new answer or
// when the input is tapped. The page itself never moves for it (see the
// height effect below). State: useMenuChat.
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
    suggestions: (n) => (n === 1 ? "1 предложение" : `${n} предложения`),
    prev: "Предишно предложение",
    next: "Следващо предложение",
    clear: "Изчисти",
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
    suggestions: (n) => (n === 1 ? "1 suggestion" : `${n} suggestions`),
    prev: "Previous suggestion",
    next: "Next suggestion",
    clear: "Clear",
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
  const { reply, sending, error, suggested, step, ask, pick, goTo, clear } = chat;
  const [compact, setCompact] = useState(false);
  const [focused, setFocused] = useState(false);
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
  const topRef = useRef(null);
  // Folded, or folding / unfolding right now: the bar's height is not measured
  // then (see the height effect), so the page and the buttons never move.
  const holdRef = useRef(false);
  const applyRef = useRef(() => {});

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

  // A new answer starts collapsed, and brings the full bar back.
  useEffect(() => {
    setExpanded(false);
    setCompact(false);
  }, [reply]);

  // Fold the answer away while the guest scrolls down the menu; bring it back
  // on scroll up. Only a clear, deliberate scroll counts (50px down, 25px up,
  // in one direction), and scrolling the chat does itself (stepper, dish taps)
  // is ignored. Never while typing or waiting for an answer. Listens in the
  // capture phase so it also sees themes that scroll inside their own
  // container (ember) instead of the page.
  useEffect(() => {
    const last = new WeakMap();
    last.set(document, window.scrollY);
    let dir = 0;
    let dist = 0;
    const onScroll = (e) => {
      const t = e.target;
      const isPage = t === document || t === document.documentElement || t === document.body;
      if (!isPage && barRef.current && barRef.current.contains(t)) return; // the chips row
      const key = isPage ? document : t;
      const y = isPage ? window.scrollY : t.scrollTop;
      const prev = last.has(key) ? last.get(key) : y;
      last.set(key, y);
      const delta = y - prev;
      if (delta === 0) return;
      if (!isGuestScroll()) {
        dist = 0;
        return;
      }
      const d = Math.sign(delta);
      if (d !== dir) {
        dir = d;
        dist = 0;
      }
      dist += Math.abs(delta);
      if (y <= 0) setCompact(false);
      else if (dir > 0 && dist >= 50 && y > 80) setCompact(true);
      else if (dir < 0 && dist >= 25) setCompact(false);
    };
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => document.removeEventListener("scroll", onScroll, { capture: true });
  }, []);
  const isCompact = compact && !focused && !sending;
  // Hold the measured height from the moment the bar starts folding until it
  // has fully unfolded again (the fold animation ends), then measure once.
  useEffect(() => {
    if (isCompact) {
      holdRef.current = true;
      return undefined;
    }
    const top = topRef.current;
    let done = false;
    const release = () => {
      if (done) return;
      done = true;
      holdRef.current = false;
      applyRef.current();
    };
    const onEnd = (e) => {
      if (e.target === top) release();
    };
    if (top) top.addEventListener("transitionend", onEnd);
    const t = setTimeout(release, 400); // no transition (reduced motion) or missed event
    return () => {
      clearTimeout(t);
      if (top) top.removeEventListener("transitionend", onEnd);
    };
  }, [isCompact]);

  // ✦ on every suggested dish where the theme prints its name, kept up to date
  // as the theme re-renders or changes screen.
  const suggestedNames = suggested
    .flatMap((s) => [s.item.name, s.item.original_name])
    .filter(Boolean)
    .map((n) => n.trim().toLowerCase());
  const namesKey = suggestedNames.join("|");
  useEffect(() => {
    const names = namesKey ? namesKey.split("|") : [];
    let marked = [];
    const unmark = () => {
      marked.forEach((el) => el.classList.remove("tmm-suggested"));
      marked = [];
    };
    const mark = () => {
      unmark();
      if (names.length === 0) return;
      const dock = barRef.current;
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const el = node.parentElement;
        if (!el || (dock && dock.contains(el))) continue;
        if (!names.includes(node.nodeValue.trim().toLowerCase())) continue;
        el.classList.add("tmm-suggested");
        marked.push(el);
      }
    };
    let frame = null;
    const schedule = () => {
      if (frame == null) frame = requestAnimationFrame(() => {
        frame = null;
        mark();
      });
    };
    mark();
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => {
      mo.disconnect();
      if (frame != null) cancelAnimationFrame(frame);
      unmark();
    };
  }, [namesKey]);

  // Show "more" only when the answer is actually cut off.
  useLayoutEffect(() => {
    const el = replyRef.current;
    setClamped(Boolean(el) && !expanded && el.scrollHeight > el.clientHeight + 1);
  }, [reply, expanded]);

  // Leave room under the page for the bar, and tell other fixed widgets how
  // tall it is (--tmm-dock-h) so they can sit above it. Always the height of
  // the UNFOLDED bar: folding it while scrolling must not change the page's
  // height or move the buttons, or the page jumps and the fold flips back.
  useEffect(() => {
    const el = barRef.current;
    if (!el) return undefined;
    const root = document.documentElement;
    const prevPadding = document.body.style.paddingBottom;
    let lastH = -1;
    const apply = () => {
      if (holdRef.current) return;
      const h = el.offsetHeight;
      if (h === lastH) return;
      lastH = h;
      document.body.style.paddingBottom = `${h}px`;
      root.style.setProperty("--tmm-dock-h", `${h}px`);
    };
    applyRef.current = apply;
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
      className={`tmm-dock${covered ? " is-covered" : ""}${isCompact ? " is-compact" : ""}`}
      ref={barRef}
      role="region"
      aria-label={strings.region}
      aria-hidden={covered || undefined}
      style={look || undefined}
    >
      <div className="tmm-dock-inner">
        {/* Folds away while scrolling down (grid 1fr -> 0fr), see dockedChat.css. */}
        <div className="tmm-dock-top" ref={topRef}>
        <div className="tmm-dock-top-clip">
        <div className="tmm-dock-top-content">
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
                  // A span, not a <button>: buttons don't wrap mid-name, so a long
                  // dish name would push the text off the screen.
                  <span
                    key={i}
                    role="button"
                    tabIndex={0}
                    className="tmm-dock-dish-inline"
                    onClick={() => pick(p.item)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        pick(p.item);
                      }
                    }}
                  >
                    {p.item.name}
                  </span>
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
                {dishes.map((p, i) => {
                  const item = p.entry ? p.entry.item : p.item;
                  const price = item.price != null && item.price !== "" ? `${formatPrice(item.price)} €` : "";
                  return (
                    <button key={i} type="button" className="tmm-dock-chip" onClick={() => pick(p.item)}>
                      {item.name}
                      {price ? <span className="tmm-dock-chip-price"> · {price}</span> : null}
                    </button>
                  );
                })}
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
        </div>
        </div>
        </div>

        {suggested.length > 0 ? (
          <div className="tmm-dock-step">
            <button type="button" className="tmm-dock-step-arrow" onClick={() => goTo(-1)} aria-label={strings.prev}>
              ‹
            </button>
            <span className="tmm-dock-step-label" aria-live="polite">
              ✦ {step < 0 ? strings.suggestions(suggested.length) : `${step + 1} / ${suggested.length}`}
            </span>
            <button type="button" className="tmm-dock-step-arrow" onClick={() => goTo(1)} aria-label={strings.next}>
              ›
            </button>
            <button type="button" className="tmm-dock-step-clear" onClick={clear}>
              {strings.clear}
            </button>
          </div>
        ) : null}

        <form className="tmm-dock-form" onSubmit={submit}>
          <input
            className="tmm-dock-input"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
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
