"use strict";

const esc = (v) =>
  String(v == null ? "" : v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const clean = (v) => String(v == null ? "" : v).replace(/\s+/g, " ").trim();

// True for real text: at least two letters in a row (filters placeholders like "-", ".", ",").
const meaningful = (v) => /[\p{L}]{2,}/u.test(clean(v));

function truncate(text, max) {
  const t = clean(text);
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 20)).replace(/[\s,.;:–-]+$/, "") + "…";
}

const ldJson = (data) =>
  '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, "\\u003c") + "</script>";

const isHttpUrl = (u) => typeof u === "string" && /^https?:\/\/\S+$/i.test(u.trim());

module.exports = { esc, clean, meaningful, truncate, ldJson, isHttpUrl };
