"use strict";

// Town of each client menu (url name -> town), confirmed by the owner (Dec 2026).
// Used for the menu pages' <title>, description, JSON-LD address and the link to
// the matching town page ("меню {град}" searches). Add new clients here.
// Clients without a town page (e.g. factory) simply have no `page`.

const PAGES = {
  sofia: "/digitalno-menyu-sofia",
  blagoevgrad: "/digitalno-menyu-blagoevgrad",
  bansko: "/digitalno-menyu-bansko",
  coast: "/digitalno-menyu-chernomorie",
};

// where: how the footer link names the town page ("Още менюта на заведения {where}").
const T = (bg, en, page, where = `в ${bg}`) => ({ bg, en, page, where });
const SOFIA = T("София", "Sofia", PAGES.sofia);
const BLAGOEVGRAD = T("Благоевград", "Blagoevgrad", PAGES.blagoevgrad);
const BANSKO = T("Банско", "Bansko", PAGES.bansko);

const TOWNS = {
  // Sofia
  merul: SOFIA,
  plate: SOFIA,
  nargileto: SOFIA,
  // Blagoevgrad
  "be-free": BLAGOEVGRAD,
  havana: BLAGOEVGRAD,
  omon: BLAGOEVGRAD,
  sakura: BLAGOEVGRAD,
  frame: BLAGOEVGRAD,
  eatalian: BLAGOEVGRAD,
  desita: BLAGOEVGRAD,
  shery: BLAGOEVGRAD,
  sky: BLAGOEVGRAD,
  prokopovich: BLAGOEVGRAD,
  modo: BLAGOEVGRAD,
  ganache: BLAGOEVGRAD,
  "vision-cafe": BLAGOEVGRAD,
  // Bansko area
  kadiyata: BANSKO,
  "red-hot": BANSKO,
  "banski-han": BANSKO,
  damyanitsa: BANSKO,
  babuch: T("Добринище", "Dobrinishte", PAGES.bansko, "в Банско и района"),
  // Black Sea coast
  jacks: T("Слънчев бряг", "Sunny Beach", PAGES.coast, "по Черноморието"),
  saloon: T("Свети Влас", "Sveti Vlas", PAGES.coast, "по Черноморието"),
  pataya: T("Приморско", "Primorsko", PAGES.coast, "по Черноморието"),
  stil: T("Приморско", "Primorsko", PAGES.coast, "по Черноморието"),
  // No town page
  factory: T("Дупница", "Dupnitsa", null),
};

const townOf = (slug) => TOWNS[slug] || null;

module.exports = { TOWNS, townOf };
