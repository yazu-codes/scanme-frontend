// Only the guest's own scrolling may fold the bar. Two guards:
//  - scrolling the chat does itself (the ‹ › stepper, tapping a dish) must not
//    count, or the bar would fold away exactly when it is being used: the chat
//    calls quietScroll() before it scrolls the page;
//  - scrolling nobody asked for (a theme settling on load, the browser
//    restoring the position, smooth scrolls started by the theme) must not
//    count either: a scroll counts only shortly after a touch, wheel or key.
let quietUntil = 0;
let lastGesture = 0;

if (typeof window !== "undefined") {
  const mark = () => {
    lastGesture = Date.now();
  };
  ["touchstart", "touchmove", "wheel", "keydown", "pointerdown"].forEach((type) =>
    window.addEventListener(type, mark, { passive: true, capture: true })
  );
}

// true when a scroll right now comes from the guest's own hand.
export function isGuestScroll() {
  return Date.now() >= quietUntil && Date.now() - lastGesture < 700;
}

export function quietScroll(ms = 1500) {
  quietUntil = Date.now() + ms;
}
