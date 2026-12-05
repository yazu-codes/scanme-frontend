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

// The same credit for loading screens, more prominent: a small pill pinned to the
// bottom of the screen (works in every theme's loading layout). Fixed dark pill
// with white text so it stays readable on any theme colour; links to tapmy.menu.
const loadingWrap = {
  position: "fixed",
  left: 0,
  right: 0,
  bottom: "calc(22px + env(safe-area-inset-bottom, 0px))",
  zIndex: 2147483000,
  display: "flex",
  justifyContent: "center",
  margin: 0,
  padding: "0 16px",
  pointerEvents: "none",
};
const loadingPill = {
  pointerEvents: "auto",
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "9px 16px",
  borderRadius: "999px",
  border: "1px solid rgba(255,255,255,0.28)",
  background: "rgba(18,18,18,0.82)",
  color: "#ffffff",
  boxShadow: "0 6px 20px rgba(0,0,0,0.28)",
  textDecoration: "none",
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
  fontStyle: "normal",
  textTransform: "none",
  fontSize: "13px",
  lineHeight: 1.2,
  letterSpacing: "0.02em",
  WebkitBackdropFilter: "blur(6px)",
  backdropFilter: "blur(6px)",
};
const loadingBrand = { fontWeight: 700, fontSize: "14px", letterSpacing: "0.01em" };

export function LoadingCredit() {
  const track = useOptionalAnalytics();
  return (
    <p className="tmm-powered tmm-powered-loading" style={loadingWrap} translate="no">
      <a
        href="https://tapmy.menu/"
        target="_blank"
        rel="noopener noreferrer"
        style={loadingPill}
        onClick={() => track && track("powered_by_click", "loading:" + window.location.pathname)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M4 11a11 11 0 0 1 16 0M7.5 14.5a6 6 0 0 1 9 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="18.5" r="2" fill="currentColor" />
        </svg>
        <span>
          Powered by <span style={loadingBrand}>TapMy.menu</span>
        </span>
      </a>
    </p>
  );
}
