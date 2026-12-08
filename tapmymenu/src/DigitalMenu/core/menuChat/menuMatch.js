// Matches the dishes the AI agent mentions (the #!#{json}#!# items in its reply)
// to the dishes in this menu, so the list can be filtered to the conversation.
//
// The agent's item JSON may carry an id, a slug, the name or the original
// (Bulgarian) name, depending on the menu, so every one of them is tried.
// Exact matches first; a partial name match is only accepted when it points
// to exactly one dish, so "салата" never lights up every salad by accident.

import { parseHighlightedContent } from "../HighlightedMessage";

export const normalize = (s) =>
  String(s ?? "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/["'„“”«»`´’]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

// Stable key for a menu item, used for filtering, highlighting and scrolling.
export const itemKey = (item) => normalize(item.slug || item.original_name || item.name);

// Returns { parts, refs }: the reply split into text and item parts, and the
// parsed item objects the agent referred to (in order, without duplicates).
export function parseReply(content) {
  const parts = parseHighlightedContent(content ?? "").map((p) => {
    if (p.type !== "item") return p;
    try {
      return { type: "item", item: JSON.parse(p.raw) };
    } catch {
      return { type: "text", value: p.raw };
    }
  });
  const refs = parts.filter((p) => p.type === "item").map((p) => p.item);
  return { parts, refs };
}

// Builds a lookup over every dish once per menu.
export function buildIndex(itemsByCategory) {
  const all = [];
  for (const [category, items] of Object.entries(itemsByCategory || {})) {
    for (const item of items || []) all.push({ category, item, key: itemKey(item) });
  }
  const exact = new Map();
  for (const entry of all) {
    for (const v of [entry.item.id, entry.item.slug, entry.item.name, entry.item.original_name]) {
      const k = normalize(v);
      if (k && !exact.has(k)) exact.set(k, entry);
    }
  }
  return { all, exact };
}

// One agent item -> one menu entry, or null.
export function findEntry(index, ref) {
  if (!ref || typeof ref !== "object") return null;
  for (const v of [ref.id, ref.slug, ref.original_name, ref.name]) {
    const k = normalize(v);
    if (k && index.exact.has(k)) return index.exact.get(k);
  }
  const name = normalize(ref.original_name || ref.name);
  if (name.length < 4) return null;
  const partial = index.all.filter((e) => {
    const n = normalize(e.item.original_name || e.item.name);
    const t = normalize(e.item.name);
    return n.includes(name) || name.includes(n) || t.includes(name) || name.includes(t);
  });
  return partial.length === 1 ? partial[0] : null;
}

// All agent items -> the set of matching dish keys (may be empty).
export function matchRefs(index, refs) {
  const keys = new Set();
  for (const ref of refs) {
    const entry = findEntry(index, ref);
    if (entry) keys.add(entry.key);
  }
  return keys;
}

// ------------------------------------------------------------- when to refresh
// After each answer the filter can:
//   "new"  replace it: the guest asked for something different
//          ("Имате ли риба?"). If the answer names no dishes, show the whole
//          menu again instead of leaving the old, now wrong, list on screen.
//   "same" refine it: a follow-up about the dishes on screen ("кое от тях е
//          най-леко?", "какво върви с него?") or a question that is not about
//          choosing food (Wi-Fi, hours). Dishes already shown narrow the list,
//          new ones are added to it, no dishes leave it as it is.
//   "all"  clear it: the guest wants the whole menu again.
//
// The agent is asked to start its answer with [[menu:new|same|all]] (see the
// hint in Theme.jsx). When it doesn't, the guest's own words decide.

const TAG = /\[\[\s*menu\s*:\s*(new|same|all)\s*\]\]\s*/gi;

// Returns { intent: "new" | "same" | "all" | null, content without the tag }.
export function readIntentTag(content) {
  let intent = null;
  const clean = String(content ?? "").replace(TAG, (_, x) => {
    if (!intent) intent = x.toLowerCase();
    return "";
  });
  return { intent, content: clean.trim() };
}

const words = (list) => list.map((w) => ` ${normalize(w)} `);

const SHOW_ALL = words([
  "цялото меню", "цялото", "всичко", "всички ястия", "покажи всичко", "цялото меню отново", "от начало", "отначало",
  "whole menu", "full menu", "entire menu", "everything", "show all", "show me everything", "start over",
]);

const FOLLOW_UP = words([
  "от тях", "от тези", "от това", "тези", "него", "нея", "го", "кое от", "коя от", "кой от", "кои от",
  "най евтин", "най евтино", "най евтината", "най лек", "най леко", "най леката", "по евтин", "по евтино",
  "по лек", "по леко", "към него", "към нея", "към това", "върви с", "с какво да", "съдържа ли", "има ли в него",
  "with it", "for it", "of these", "of them", "these", "those", "which one", "which of", "cheapest", "lightest",
  "goes with", "go with", "pair with", "does it", "is it",
]);

const INFO = words([
  "wifi", "wi fi", "парола", "работно време", "до колко", "кога затваряте", "отворено", "плащане", "карта", "карти",
  "резервация", "резервирам", "телефон", "адрес", "паркинг", "тоалетна", "сметка", "бакшиш", "password", "opening hours",
  "hours", "open", "close", "pay", "card", "cards", "reservation", "book a table", "parking", "toilet", "bathroom",
  "address", "phone", "bill", "tip",
]);

const has = (text, list) => list.some((w) => text.includes(w));

// The guest's question -> "new" | "same" | "all".
export function guessIntent(question) {
  const t = ` ${normalize(question)} `;
  if (has(t, SHOW_ALL)) return "all";
  if (has(t, FOLLOW_UP) || has(t, INFO)) return "same";
  return "new";
}

// current: Set of keys or null (whole menu); matched: Set of keys from the answer.
export function nextFilter(current, matched, intent) {
  if (intent === "all") return null;
  if (intent === "same") {
    if (matched.size === 0) return current;
    if (!current) return matched;
    const inside = [...matched].every((k) => current.has(k));
    return inside ? matched : new Set([...current, ...matched]);
  }
  return matched.size > 0 ? matched : null;
}

// ------------------------------------------------------------- tidy answer
// The agent answers in chat-style markdown (**bold**, *italic*, "- " lists,
// blank lines). The bar shows a short, calm paragraph instead: markers are
// dropped and list lines are joined into one sentence ("A – …, B – …").
// Dish tokens (#!#{json}#!#) are kept exactly as they are.
// No regex lookbehind, for older iOS Safari.
export function tidyReply(content) {
  const tokens = [];
  let s = String(content ?? "").replace(/#!#([\s\S]*?)#!#/g, (m) => {
    tokens.push(m);
    return `\uE000${tokens.length - 1}\uE001`; // private-use marks, never in a real answer
  });
  s = s
    .replace(/\r/g, "")
    .replace(/\[([^\]]+)\]\((?:[^)]+)\)/g, "$1") // [text](url) -> text
    .replace(/\*\*|__|`/g, "") // bold, code
    .replace(/(^|[\s(])[*_]([^*_\n]+?)[*_](?=[\s).,!?;:]|$)/g, "$1$2"); // *italic*

  const lines = s
    .split("\n")
    .map((raw) => {
      const t = raw.trim().replace(/^#{1,6}\s+/, "");
      const m = t.match(/^(?:[-*•·]|\d+[.)])\s+(.*)$/);
      return m ? { text: m[1].trim(), item: true } : { text: t, item: false };
    })
    .filter((l) => l.text);

  let out = "";
  lines.forEach((l, i) => {
    if (i === 0) {
      out = l.text;
      return;
    }
    const prev = lines[i - 1];
    let sep = " ";
    if (!/[.!?:;…,]$/.test(prev.text)) {
      if (l.item && prev.item) sep = ", ";
      else if (prev.item) sep = ". ";
    }
    out += sep + l.text;
  });

  return out.replace(/[ \t]{2,}/g, " ").replace(/\uE000(\d+)\uE001/g, (_, i) => tokens[Number(i)]);
}
