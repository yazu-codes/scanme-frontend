import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

// The minimal theme's AI chat: always docked at the bottom of the screen, not
// behind a floating button. It shows only the latest answer (clamped to a few
// lines, with "more"), the dishes the agent named as tappable chips, and the
// input. Filtering the menu itself happens in Theme.jsx.
//
// Props:
//   strings     UI text in the guest's language (see Theme.jsx)
//   reply       { parts } of the latest answer, or null
//   sending     true while waiting for the agent
//   error       true when the last request failed
//   filterCount how many dishes the filtered menu shows (0 = whole menu)
//   onAsk(text) send a question
//   onPick(ref) a dish mentioned in the answer was tapped
//   onClear()   show the whole menu again and start over
//   onHeight(px) the bar's height, so the page can leave room for it
export default function AskBar({ strings, reply, sending, error, filterCount, onAsk, onPick, onClear, onHeight }) {
  const [text, setText] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);
  const barRef = useRef(null);
  const replyRef = useRef(null);

  // A new answer starts collapsed.
  useEffect(() => setExpanded(false), [reply]);

  // Show "more" only when the answer is actually cut off.
  useLayoutEffect(() => {
    const el = replyRef.current;
    setClamped(Boolean(el) && !expanded && el.scrollHeight > el.clientHeight + 1);
  }, [reply, expanded]);

  // Report the height so the menu is never hidden behind the bar.
  useEffect(() => {
    const el = barRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(() => onHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [onHeight]);

  // Keep the bar above the on-screen keyboard where the browser only shrinks
  // the visual viewport (Android Chrome, older WebViews). Written to the DOM
  // directly so typing never re-renders the bar mid-composition.
  useEffect(() => {
    const vv = window.visualViewport;
    const el = barRef.current;
    if (!vv || !el) return undefined;
    const update = () => {
      const covered = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      el.style.bottom = `${covered}px`;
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
    onAsk(q);
    setText("");
  }

  const dishes = reply ? reply.parts.filter((p) => p.type === "item") : [];

  return (
    <div className="dmm-ask" ref={barRef} role="region" aria-label={strings.region}>
      <div className="dmm-ask-inner">
        {sending ? (
          <p className="dmm-ask-status" aria-live="polite">{strings.thinking}</p>
        ) : error ? (
          <p className="dmm-ask-status" aria-live="polite">{strings.error}</p>
        ) : reply ? (
          <div className="dmm-ask-answer" aria-live="polite">
            <p ref={replyRef} className={`dmm-ask-reply${expanded ? "" : " is-clamped"}`}>
              {reply.parts.map((p, i) =>
                p.type === "text" ? (
                  <span key={i}>{p.value}</span>
                ) : (
                  <button key={i} type="button" className="dmm-ask-dish-inline" onClick={() => onPick(p.item)}>
                    {p.item.name}
                  </button>
                )
              )}
            </p>
            {clamped ? (
              <button type="button" className="dmm-ask-more" onClick={() => setExpanded(true)}>
                {strings.more}
              </button>
            ) : null}
            {dishes.length > 0 ? (
              <div className="dmm-ask-dishes">
                {dishes.map((p, i) => (
                  <button key={i} type="button" className="dmm-ask-chip" onClick={() => onPick(p.item)}>
                    {p.item.name}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="dmm-ask-dishes" aria-label={strings.ideas}>
            {strings.starters.map((s) => (
              <button key={s} type="button" className="dmm-ask-chip" onClick={() => onAsk(s, "new")}>
                {s}
              </button>
            ))}
          </div>
        )}

        {filterCount > 0 ? (
          <div className="dmm-ask-filter">
            <span>{strings.showing(filterCount)}</span>
            <button type="button" onClick={onClear}>{strings.showAll}</button>
          </div>
        ) : null}

        <form className="dmm-ask-form" onSubmit={submit}>
          <input
            className="dmm-ask-input"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={strings.placeholder}
            aria-label={strings.placeholder}
            enterKeyHint="send"
            autoComplete="off"
            maxLength={300}
          />
          <button className="dmm-ask-send" type="submit" disabled={!text.trim() || sending} aria-label={strings.send}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M4 12h14M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
