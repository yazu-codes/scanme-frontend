import { useEffect, useMemo, useState } from "react";
import { orderTypesAt, placeTime } from "./orderHours";

const CHECK_MS = 5000;

const minuteNow = () => {
  const { day, minutes } = placeTime(new Date());
  return day * 1440 + minutes;
};

// Which order types are open now and when the others open, kept up to date
// while the menu stays on screen.
export default function useOrderHours(types, hours) {
  const [now, setNow] = useState(minuteNow);
  useEffect(() => {
    const check = () => setNow(minuteNow());
    const timer = setInterval(check, CHECK_MS);
    // Phones stop timers of a page that isn't on screen.
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);
  return useMemo(
    () => orderTypesAt(types || [], hours, { day: Math.floor(now / 1440), minutes: now % 1440 }),
    [types, hours, now]
  );
}
