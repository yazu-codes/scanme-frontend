import React, { useEffect, useMemo, useState } from "react";
import useDigitalMenu from "./core/useDigitalMenu";
import themes from "./themes";

// urlname -> which menu to fetch (core concern)
// code -> menu code to use for QR
// theme   -> which visual style to render it with (themes concern)
// Minimum time the loading screen stays up, so guests can see the
// "Powered by TapMy.menu" credit on it. TEST (Dec 2026): set to 0 to go back
// to showing the menu as soon as it has loaded.
const MIN_LOADING_MS = 2000;

export default function DigitalMenu({ urlname, theme = "luxury" }) {
  const loaded = useDigitalMenu(urlname);
  const [minDone, setMinDone] = useState(MIN_LOADING_MS <= 0);
  useEffect(() => {
    if (MIN_LOADING_MS <= 0) return undefined;
    const t = setTimeout(() => setMinDone(true), MIN_LOADING_MS);
    return () => clearTimeout(t);
  }, []);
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

  return <Theme {...menuData} />;
}