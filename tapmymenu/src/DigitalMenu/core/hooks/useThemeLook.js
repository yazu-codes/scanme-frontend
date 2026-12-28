import { useEffect, useState } from "react";

// Lets shared widgets (the docked chat, ordering) look like the theme they sit
// on, without any theme knowing about them: every theme sets the page
// background on <body> and its typeface on its <main>.

// "rgb(12, 34, 56)" / "rgba(...)" -> [r, g, b, a] or null.
function parseRgb(css) {
  const m = String(css || "").match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(",").map((x) => parseFloat(x));
  return [r, g, b, a];
}

// Reads the theme's page colour and typeface into CSS variables.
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

// look:    the CSS variables, null until first read
// covered: a theme's dish card or drawer, or a shared sheet, is open, so
//          widgets should step out of the way. Themes lock page scrolling while
//          a card is open (usePanelScrollLock); the sheets set
//          html.tmm-sheet-open.
export default function useThemeLook() {
  const [look, setLook] = useState(null);
  const [covered, setCovered] = useState(false);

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

  return { look, covered };
}
