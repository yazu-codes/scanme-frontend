import React, { useEffect, useMemo, useRef, useState } from "react";
import useDigitalMenu from "./core/useDigitalMenu";
import themes from "./themes";
import { ChatModeProvider, DishOpenerProvider, chatModeFor } from "./core/menuChat/ChatMode";
import useMenuChat from "./core/menuChat/useMenuChat";
import DockedChat from "./core/menuChat/DockedChat";
import { OrderingProvider } from "./core/ordering/OrderingContext";
import OrderWidget from "./core/ordering/OrderWidget";
import { ORDERING_API_BASE } from "./core/ordering/orderingClient";

// "?preview=1" shows the menu inside another page (see App.js): no real orders.
const canOrder = () =>
  Boolean(ORDERING_API_BASE) && new URLSearchParams(window.location.search).get("preview") !== "1";

// urlname -> which menu to fetch (core concern)
// code -> menu code to use for QR
// theme   -> which visual style to render it with (themes concern)
// TEST (Dec 2026): on a random ~1 in 6-7 menu opens, keep the loading screen
// up for at least MIN_LOADING_MS so guests can see the "Powered by TapMy.menu"
// credit. All other opens show the menu as soon as it has loaded.
// To turn the test off: set SLOW_LOADING_CHANCE = 0.
const MIN_LOADING_MS = 2000;
const SLOW_LOADING_CHANCE = 0.15;

export default function DigitalMenu({ urlname, theme = "luxury" }) {
  const loaded = useDigitalMenu(urlname);
  // Decided once per page open.
  const [slow] = useState(() => MIN_LOADING_MS > 0 && Math.random() < SLOW_LOADING_CHANCE);
  const [minDone, setMinDone] = useState(!slow);
  useEffect(() => {
    if (!slow) return undefined;
    const t = setTimeout(() => setMinDone(true), MIN_LOADING_MS);
    return () => clearTimeout(t);
  }, [slow]);
  // Keep showing "loading" until the minimum time has passed (errors show at once).
  const menuData = useMemo(
    () => (!minDone && loaded.status === "ready" ? { ...loaded, status: "loading" } : loaded),
    [loaded, minDone]
  );
  console.log("DigitalMenu: menuData", menuData);
  useEffect(() => {
    if (menuData.menu == null && menuData.status === "ready") {
      // Full page load to the landing page. "/" lives in public/index.html, outside React,
      // so React Router's navigate("/") would not show it.
      window.location.replace("/");
    }
  }, [menuData]);

  const Theme = themes[menuData.config?.theme] || themes.luxury;

  // AI chat: the floating bubble (inside each theme) or the docked bar that
  // suggests dishes from the conversation (here, next to any theme).
  const chatMode = chatModeFor(menuData.config);
  const dishOpener = useRef(null);
  const chat = useMenuChat({
    dishOpener,
    urlname: menuData.urlname,
    itemsByCategory: menuData.itemsByCategory,
    enabled: chatMode === "docked",
  });

  const takesOrders = Boolean(menuData.status === "ready" && menuData.menu?.order_types?.length && canOrder());

  // A menu that takes orders shows no slogan: guests order here, and slogans
  // often say to call ("Call and order directly!"). Also in previews.
  const ordersHere = Boolean(menuData.menu?.order_types?.length && ORDERING_API_BASE);
  const themeData = useMemo(
    () =>
      ordersHere
        ? { ...menuData, owner: { ...menuData.owner, menu_owner_slogan: "", menu_owner_slogan_en: "" } }
        : menuData,
    [menuData, ordersHere]
  );

  return (
    <ChatModeProvider value={chatMode}>
      <DishOpenerProvider value={dishOpener}>
        <OrderingProvider
          key={menuData.urlname}
          enabled={takesOrders}
          orderTypes={menuData.menu?.order_types}
          orderHours={menuData.menu?.order_hours}
          deliveryArea={menuData.menu?.delivery_area}
          urlname={menuData.urlname}
          categories={menuData.categories}
          itemsByCategory={menuData.itemsByCategory}
          categoryOrder={menuData.config.category_order}
        >
          <Theme {...themeData} />
          {chat.available && menuData.status === "ready" ? <DockedChat chat={chat} /> : null}
          {takesOrders ? <OrderWidget /> : null}
        </OrderingProvider>
      </DishOpenerProvider>
    </ChatModeProvider>
  );
}
