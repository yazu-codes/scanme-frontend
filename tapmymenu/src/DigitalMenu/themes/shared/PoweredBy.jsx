import React from "react";
import { useOptionalAnalytics } from "../../core/Analytics";

// Small "Powered by TapMyMenu" credit for the very bottom of every theme.
// It inherits the theme's text colour and font, so it matches each design,
// and stays quiet (small, faded) so it never competes with the venue's menu.
// Opens tapmy.menu in a new tab so the guest keeps their place in the menu.

const wrap = {
  display: "block",
  margin: "14px 0 0",
  padding: 0,
  fontSize: "11px",
  lineHeight: 1.4,
  letterSpacing: "0.04em",
  opacity: 0.6,
  textAlign: "center",
};
const link = { color: "inherit", textDecoration: "none", fontWeight: 600 };

export default function PoweredBy({ className = "", style }) {
  const track = useOptionalAnalytics(); // null outside the analytics provider (e.g. a preview)
  return (
    <p className={`tmm-powered ${className}`.trim()} style={{ ...wrap, ...style }} translate="no">
      Powered by{" "}
      <a
        href="https://tapmy.menu/"
        target="_blank"
        rel="noopener noreferrer"
        style={link}
        onClick={() => track && track("powered_by_click", window.location.pathname)}
      >
        TapMyMenu
      </a>
    </p>
  );
}

// The same credit for loading screens: pinned to the bottom of the screen so it
// works in every theme's loading layout, and links to the tapmy.menu landing page.
const loadingWrap = {
  position: "fixed",
  left: 0,
  right: 0,
  bottom: "calc(18px + env(safe-area-inset-bottom, 0px))",
  zIndex: 2147483000,
  margin: 0,
  padding: "0 16px",
  fontSize: "12px",
  lineHeight: 1.4,
  letterSpacing: "0.04em",
  opacity: 0.7,
  textAlign: "center",
  pointerEvents: "auto",
};

export function LoadingCredit() {
  const track = useOptionalAnalytics();
  return (
    <p className="tmm-powered tmm-powered-loading" style={loadingWrap} translate="no">
      Powered by{" "}
      <a
        href="https://tapmy.menu/"
        target="_blank"
        rel="noopener noreferrer"
        style={link}
        onClick={() => track && track("powered_by_click", "loading:" + window.location.pathname)}
      >
        TapMy.menu
      </a>
    </p>
  );
}
