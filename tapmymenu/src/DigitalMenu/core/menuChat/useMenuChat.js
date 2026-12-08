import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useOptionalAnalytics } from "../Analytics";
import { sendToAgent, healthCheckAgent, buildAgentPayload, pushFIFO, localeNote } from "../agentClient";
import { getLocaleCookie } from "../cookieUtils";
import { buildIndex, findEntry, matchRefs, parseReply, itemKey, readIntentTag, guessIntent, nextFilter } from "./menuMatch";

// State of the docked AI chat: the conversation, the latest answer and the
// filter it puts on the menu. Theme-independent: DigitalMenu/index.jsx uses
// filterMenu() to hand the theme only the dishes of the conversation, so any
// theme shows the filtered menu with no changes of its own.

const TEMPERATURE = 0.1;

// Added to the question that is sent (never shown): keeps answers short, makes
// the agent name dishes (which drives the filter) and tag what the answer
// should do to the filter (see nextFilter in menuMatch.js).
const BRIEF_HINT =
  "\n\n(Answer briefly, in 1-2 sentences, in my language, and name the specific dishes from the menu that fit. " +
  "Start your answer with [[menu:new]] if I am asking for different dishes than before, [[menu:same]] if I am asking about " +
  "the dishes we were just discussing or about something other than choosing food, or [[menu:all]] if I want to see the whole menu.)";

// Scrolls to where the menu starts after the filter changes. Themes differ, so
// the first <main> is used, else the top of the page.
function scrollToMenu() {
  const main = document.querySelector("main");
  const top = main ? Math.max(0, main.getBoundingClientRect().top + window.scrollY - 16) : 0;
  window.scrollTo({ top, behavior: "smooth" });
}

// Finds a dish on the page by its visible name (every theme prints it, in its
// own markup), scrolls to it and flashes it once.
function revealDish(names) {
  const wanted = names.filter(Boolean).map((n) => n.trim().toLowerCase());
  if (wanted.length === 0) return;
  const dock = document.querySelector(".tmm-dock");
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const el = node.parentElement;
    if (!el || (dock && dock.contains(el))) continue;
    if (!wanted.includes(node.nodeValue.trim().toLowerCase())) continue;
    if (el.getClientRects().length === 0) continue; // hidden
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.remove("tmm-dock-picked");
    void el.offsetWidth; // restart the flash
    el.classList.add("tmm-dock-picked");
    return;
  }
}

export default function useMenuChat({ urlname, itemsByCategory, enabled, dishOpener }) {
  const track = useOptionalAnalytics();
  const [available, setAvailable] = useState(false);
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [reply, setReply] = useState(null);
  const [filter, setFilter] = useState(null); // Set of item keys, or null = whole menu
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
        const { parts, refs } = parseReply(tagged.content);
        const keys = matchRefs(index, refs);
        const intent = intentOverride || tagged.intent || guessIntent(question);
        setReply({ parts });
        const next = nextFilter(filter, keys, intent);
        if (next !== filter) {
          setFilter(next);
          requestAnimationFrame(scrollToMenu);
        }
      } catch {
        setError(true);
      } finally {
        setSending(false);
      }
    },
    [messages, sending, index, urlname, track, filter]
  );

  const pick = useCallback(
    (ref) => {
      const entry = findEntry(index, ref);
      if (!entry) return;
      if (track) track("item_click", `${urlname}/${entry.item.slug ?? entry.item.name}`);
      if (filter && !filter.has(entry.key)) setFilter(new Set([...filter, entry.key]));
      // The theme's own dish card works on any screen; themes without one
      // (classic, minimal) show every dish on one page, so scroll to it there.
      const open = dishOpener && dishOpener.current;
      if (open) {
        open(entry.item);
        return;
      }
      // After the menu has re-rendered with the dish in it.
      setTimeout(() => revealDish([entry.item.name, entry.item.original_name]), 60);
    },
    [index, filter, urlname, track, dishOpener]
  );

  const clear = useCallback(() => {
    setFilter(null);
    setReply(null);
    setMessages([]);
    turnRef.current = 0;
    setError(false);
    requestAnimationFrame(scrollToMenu);
  }, []);

  // The props a theme gets: only the conversation's dishes while filtering.
  const filterMenu = useCallback(
    (categories, byCategory) => {
      if (!filter) return { categories, itemsByCategory: byCategory };
      const out = {};
      const kept = [];
      for (const c of categories || []) {
        const items = ((byCategory || {})[c] || []).filter((item) => filter.has(itemKey(item)));
        if (items.length > 0) {
          out[c] = items;
          kept.push(c);
        }
      }
      return { categories: kept, itemsByCategory: out };
    },
    [filter]
  );

  return {
    available: enabled && available,
    reply,
    sending,
    error,
    filterCount: filter ? filter.size : 0,
    filterKey: filter ? [...filter].sort().join("|") : "",
    ask,
    pick,
    clear,
    filterMenu,
  };
}
