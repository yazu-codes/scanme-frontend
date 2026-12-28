import { useEffect, useState } from "react";

const KEYBOARD_PX = 120; // more than an address bar sliding away

// The part of the screen above the phone's keyboard as { top, height }, or null
// while there is no keyboard. Phones lay the keyboard over the page and slide
// the page around under it; a sheet that fits in this box stays put instead.
export default function useKeyboardRoom() {
  const [room, setRoom] = useState(null);

  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return undefined;
    let width = 0;
    let tallest = 0;
    const update = () => {
      if (view.scale > 1.05) return; // zoomed in by the guest: leave it alone
      if (view.width !== width) {
        width = view.width;
        tallest = document.documentElement.clientHeight;
      }
      tallest = Math.max(tallest, view.height);
      const top = Math.round(view.offsetTop);
      const height = Math.round(view.height);
      const next = tallest - view.height > KEYBOARD_PX ? { top, height } : null;
      setRoom((now) => (now && next && now.top === top && now.height === height ? now : next));
    };
    update();
    view.addEventListener("resize", update);
    view.addEventListener("scroll", update);
    return () => {
      view.removeEventListener("resize", update);
      view.removeEventListener("scroll", update);
    };
  }, []);

  return room;
}
