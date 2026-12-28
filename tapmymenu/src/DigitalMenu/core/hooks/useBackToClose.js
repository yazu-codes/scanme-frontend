import { useEffect } from "react";

// Makes the phone's back gesture close an open sheet instead of leaving the
// menu. Opening pushes a history entry with the same address; closing any other
// way steps back over it. Same idea as the themes' own useBackToClose, for the
// shared widgets in core/. `close` must be stable (useCallback).
//
// Some themes (noir, ember) navigate on every popstate, so they must not hear
// about the steps over the sheet's own entry. Browsers call window's popstate
// listeners in the order they were added, so the one listener here is added
// when this file loads, before the router's and any theme's.
let counter = 0;
let onStep = null; // set while a sheet waits for the next popstate

window.addEventListener("popstate", (e) => {
  if (!onStep) return;
  e.stopImmediatePropagation();
  const step = onStep;
  onStep = null;
  step();
});

export default function useBackToClose(open, close) {
  useEffect(() => {
    if (!open) return undefined;
    counter += 1;
    const token = `tmm-sheet-${counter}`;
    window.history.pushState({ ...(window.history.state || {}), tmmSheet: token }, "", window.location.href);
    onStep = close;
    return () => {
      const state = window.history.state;
      const stillThere = state && state.tmmSheet === token;
      // Closed some other way: step back over the entry, and keep that quiet too.
      onStep = stillThere ? () => {} : null;
      if (stillThere) window.history.back();
    };
  }, [open, close]);
}
