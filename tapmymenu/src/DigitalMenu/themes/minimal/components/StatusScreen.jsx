import React from "react";
import { LoadingCredit } from "../../shared/PoweredBy";

export function LoadingScreen() {
  return (
    <div className="dmm-root dmm-state-message">
      <p>Loading menu…</p>
      <LoadingCredit />
    </div>
  );
}

export function ErrorScreen() {
  return (
    <div className="dmm-root dmm-state-message">
      <p>We couldn't load this menu. Please try again shortly.</p>
    </div>
  );
}
