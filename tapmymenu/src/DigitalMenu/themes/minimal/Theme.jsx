import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./theme.css";

import useBodyBackgroundSync from "../shared/hooks/useBodyBackgroundSync";
import useGoogleFont from "../shared/hooks/useGoogleFont";
import { useOptionalAnalytics } from "../../core/Analytics";
import { getLocaleCookie } from "../../core/cookieUtils";
import { sendToAgent, healthCheckAgent, buildAgentPayload, pushFIFO } from "../../core/agentClient";

import Header from "./components/Header";
import CategoryList from "./components/CategoryList";
import CategorySection from "./components/CategorySection";
import Footer from "./components/Footer";
import AskBar from "./components/AskBar";
import { LoadingScreen, ErrorScreen } from "./components/StatusScreen";
import { buildIndex, findEntry, matchRefs, parseReply, itemKey, readIntentTag, guessIntent, nextFilter } from "./menuMatch";

// "Minimal" — plain editorial list, no images/cards, no slide-in panel
// (items expand inline instead), no sticky/scroll-spy nav. Deliberately
// ignores the menu's configured colors and always uses its own fixed
// palette (see theme.css) — proving a theme can override config, not
// just apply it.
//
// AI chat: docked at the bottom (components/AskBar). The agent answers
// briefly, and the dishes it names (#!#{json}#!# in its reply) filter the
// menu to the conversation. Each answer replaces, refines or clears the
// filter (see nextFilter in menuMatch.js); "show the whole menu" clears it.
// The bar only appears when the agent answers its health check.
//
// Same props as every other theme, straight from core/useDigitalMenu.

const TEMPERATURE = 0.1;

// Added to the question that is sent (never shown): keeps answers short and
// makes the agent name dishes, which is what drives the filtering.
const BRIEF_HINT =
  "\n\n(Answer briefly, in 1-2 sentences, in the language of my question, and name the specific dishes from the menu that fit. " +
  "Start your answer with [[menu:new]] if I am asking for different dishes than before, [[menu:same]] if I am asking about " +
  "the dishes we were just discussing or about something other than choosing food, or [[menu:all]] if I want to see the whole menu.)";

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

export default function MinimalTheme({ urlname, status, owner, categories, itemsByCategory }) {
  useBodyBackgroundSync("#fdfcf9");
  useGoogleFont("Fraunces");
  const track = useOptionalAnalytics();

  const strings = STRINGS[getLocaleCookie() === "bg" ? "bg" : "en"];
  const [available, setAvailable] = useState(false);
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [reply, setReply] = useState(null);
  const [filter, setFilter] = useState(null); // Set of item keys, or null = whole menu
  const [barHeight, setBarHeight] = useState(0);
  const mainRef = useRef(null);

  const index = useMemo(() => buildIndex(itemsByCategory), [itemsByCategory]);

  useEffect(() => {
    let cancelled = false;
    healthCheckAgent().then((ok) => !cancelled && setAvailable(ok));
    return () => {
      cancelled = true;
    };
  }, []);

  const scrollToMenuTop = () => {
    const el = mainRef.current;
    if (el) window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 16), behavior: "smooth" });
  };

  // intentOverride: the starter chips are always a new search.
  const ask = useCallback(
    async (question, intentOverride) => {
      if (sending) return;
      const withUser = pushFIFO(messages, { type: "user", content: question });
      setMessages(withUser);
      setSending(true);
      setError(false);
      if (track) track("ai_question", urlname);
      try {
        const outgoing = withUser.map((m, i) => (i === withUser.length - 1 ? { ...m, content: m.content + BRIEF_HINT } : m));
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
          scrollToMenuTop();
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
      requestAnimationFrame(() => {
        const el = document.querySelector(`[data-dmm-key="${CSS.escape(entry.key)}"]`);
        if (!el) return;
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.remove("is-picked");
        void el.offsetWidth; // restart the highlight animation
        el.classList.add("is-picked");
      });
    },
    [index, filter, urlname, track]
  );

  const clear = useCallback(() => {
    setFilter(null);
    setReply(null);
    setMessages([]);
    setError(false);
    scrollToMenuTop();
  }, []);

  if (status === "loading") return <LoadingScreen />;
  if (status === "error") return <ErrorScreen />;

  const shown = filter
    ? categories
        .map((c) => [c, (itemsByCategory[c] || []).filter((item) => filter.has(itemKey(item)))])
        .filter(([, items]) => items.length > 0)
    : categories.map((c) => [c, itemsByCategory[c] || []]);

  return (
    <div className="dmm-root" style={available ? { paddingBottom: barHeight } : undefined}>
      <Header owner={owner} />
      {filter ? null : <CategoryList categories={categories} />}

      <main className="dmm-main" ref={mainRef}>
        {shown.map(([category, items]) => (
          <CategorySection key={category} category={category} items={items} />
        ))}
      </main>

      <Footer owner={owner} />

      {available ? (
        <AskBar
          strings={strings}
          reply={reply}
          sending={sending}
          error={error}
          filterCount={filter ? filter.size : 0}
          onAsk={ask}
          onPick={pick}
          onClear={clear}
          onHeight={setBarHeight}
        />
      ) : null}
    </div>
  );
}
