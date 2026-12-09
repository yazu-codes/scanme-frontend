import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useOptionalAnalytics } from "../Analytics";
import { getLocaleCookie } from "../cookieUtils";
import { sendToAgent, healthCheckAgent, buildAgentPayload, pushFIFO, localeNote } from "../agentClient";
import { buildIndex, findEntry, matchRefs, parseReply, readIntentTag, guessIntent, nextFilter, tidyReply } from "./menuMatch";
import { quietScroll } from "./dockScroll";

// State of the docked AI chat: the conversation, the latest answer and the
// dishes it suggests. The menu itself is never filtered: the theme renders the
// whole menu as usual, suggested dishes get a ✦ mark (DockedChat marks them on
// the page) and the bar steps through them ("‹ 1 / 3 ›").

const TEMPERATURE = 0.1;

// Added to the question that is sent (never shown): keeps answers short, makes
// the agent name dishes (which drives the suggestions) and tag what the answer
// should do to them (see nextFilter in menuMatch.js).
const BRIEF_HINT =
  "\n\n(Answer briefly, in 1-2 sentences, in my language, and name the specific dishes from the menu that fit. " +
  "Start your answer with [[menu:new]] if I am asking for different dishes than before, [[menu:same]] if I am asking about " +
  "the dishes we were just discussing or about something other than choosing food, or [[menu:all]] if I want to see the whole menu.)";

// Finds a dish on the page by its visible name (every theme prints it, in its
// own markup), scrolls to it and flashes it once. false when it isn't on the
// page (another screen of noir / ember, a closed section, ...).
function revealDish(names) {
  const wanted = names.filter(Boolean).map((n) => n.trim().toLowerCase());
  if (wanted.length === 0) return false;
  const dock = document.querySelector(".tmm-dock");
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const el = node.parentElement;
    if (!el || (dock && dock.contains(el))) continue;
    if (!wanted.includes(node.nodeValue.trim().toLowerCase())) continue;
    if (el.getClientRects().length === 0) continue; // hidden
    quietScroll();
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("tmm-dock-picked");
    void el.offsetWidth; // restart the flash
    el.classList.add("tmm-dock-picked");
    return true;
  }
  return false;
}

export default function useMenuChat({ urlname, itemsByCategory, enabled, dishOpener }) {
  const track = useOptionalAnalytics();
  const [available, setAvailable] = useState(false);
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [reply, setReply] = useState(null);
  // Suggested dishes, in the order the conversation named them: [{ key, item }].
  const [suggested, setSuggested] = useState([]);
  // Which suggestion the stepper last went to (-1 = none yet).
  const [step, setStep] = useState(-1);
  const turnRef = useRef(0); // questions asked so far, for the language note

  const index = useMemo(() => buildIndex(itemsByCategory), [itemsByCategory]);

  useEffect(() => {
    if (!enabled) return undefined;
    let cancelled = false;
    healthCheckAgent().then((ok) => !cancelled && setAvailable(ok));
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  // intentOverride: the starter questions are always a new search.
  const ask = useCallback(
    async (question, intentOverride) => {
      if (sending) return;
      turnRef.current += 1;
      const sent = question + localeNote(getLocaleCookie(), turnRef.current);
      const withUser = pushFIFO(messages, { type: "user", content: question, sent });
      setMessages(withUser);
      setSending(true);
      setError(false);
      if (track) track("ai_question", urlname);
      try {
        const outgoing = withUser.map((m, i) => (i === withUser.length - 1 ? { ...m, sent: m.sent + BRIEF_HINT } : m));
        const { content } = await sendToAgent(buildAgentPayload(urlname, outgoing, TEMPERATURE));
        setMessages((prev) => pushFIFO(prev, { type: "assistant", content }));
        const tagged = readIntentTag(content);
        const { parts, refs } = parseReply(tidyReply(tagged.content));
        // Each dish in the answer gets its menu entry (for the price and to open it).
        const shownParts = parts.map((p) => (p.type === "item" ? { ...p, entry: findEntry(index, p.item) } : p));
        const keys = matchRefs(index, refs);
        const intent = intentOverride || tagged.intent || guessIntent(question);
        setReply({ parts: shownParts, matched: keys.size });

        // Same rules as before (replace / refine / clear), applied to the
        // suggestions instead of hiding dishes.
        const current = suggested.length ? new Set(suggested.map((s) => s.key)) : null;
        const next = nextFilter(current, keys, intent);
        if (next !== current) {
          const byKey = new Map(index.all.map((e) => [e.key, e]));
          const list = [];
          for (const k of [...keys, ...suggested.map((s) => s.key)]) {
            if (next && next.has(k) && byKey.has(k) && !list.some((s) => s.key === k)) list.push({ key: k, item: byKey.get(k).item });
          }
          setSuggested(list);
          setStep(-1);
        }
      } catch {
        setError(true);
      } finally {
        setSending(false);
      }
    },
    [messages, sending, index, urlname, track, suggested]
  );

  // A dish tapped in the answer: open the theme's dish card (works on any
  // screen); themes without one show every dish on one page, so scroll to it.
  const pick = useCallback(
    (ref) => {
      const entry = findEntry(index, ref);
      if (!entry) return;
      if (track) track("item_click", `${urlname}/${entry.item.slug ?? entry.item.name}`);
      const open = dishOpener && dishOpener.current;
      if (open) open(entry.item);
      else revealDish([entry.item.name, entry.item.original_name]);
    },
    [index, urlname, track, dishOpener]
  );

  // The stepper: go to the previous / next suggestion where it sits in the
  // menu; when it isn't on this screen, open its dish card instead.
  const goTo = useCallback(
    (delta) => {
      const n = suggested.length;
      if (n === 0) return;
      const i = step < 0 ? (delta > 0 ? 0 : n - 1) : (step + delta + n) % n;
      setStep(i);
      const { item } = suggested[i];
      if (!revealDish([item.name, item.original_name])) {
        const open = dishOpener && dishOpener.current;
        if (open) open(item);
      }
    },
    [suggested, step, dishOpener]
  );

  const clear = useCallback(() => {
    setSuggested([]);
    setStep(-1);
    setReply(null);
    setMessages([]);
    setError(false);
    turnRef.current = 0;
  }, []);

  return {
    available: enabled && available,
    reply,
    sending,
    error,
    suggested,
    step,
    ask,
    pick,
    goTo,
    clear,
  };
}
