import { useEffect, useState } from "react";
import { getOrder } from "./orderingClient";

const POLL_PENDING_MS = 5000;
const POLL_DECIDED_MS = 10000;
const POLL_DELIVERED_MS = 60000; // only in case that was a wrong tap

// Follows an order until it can't change any more.
// Returns { order, setOrder, problem }: problem is "order_not_found" when there
// is no such order, or "network" while it can't be loaded at all.
export default function useOrderStatus(orderId) {
  const [order, setOrder] = useState(null);
  const [problem, setProblem] = useState(null);

  useEffect(() => {
    setProblem(null);
    if (!orderId) return undefined;
    let done = false;
    let timer = null;
    let latestCheck = 0;

    async function check() {
      clearTimeout(timer);
      latestCheck += 1;
      const mine = latestCheck;
      const outdated = () => done || mine !== latestCheck;
      let wait = POLL_PENDING_MS;
      try {
        const latest = await getOrder(orderId);
        if (outdated()) return;
        setProblem(null);
        setOrder(latest);
        if (latest.status === "rejected" || latest.status === "cancelled") {
          done = true;
          return;
        }
        if (latest.status === "delivered") wait = POLL_DELIVERED_MS;
        else if (latest.status !== "pending") wait = POLL_DECIDED_MS;
      } catch (err) {
        if (outdated()) return;
        const missing = err.code === "order_not_found";
        setProblem(missing ? err.code : "network");
        if (missing) {
          done = true;
          return;
        }
      }
      timer = setTimeout(check, wait);
    }

    // Phones stop timers and drop requests of a page that isn't on screen. When
    // the guest is back, look right away instead of waiting for what was lost.
    const back = () => {
      if (!done && document.visibilityState !== "hidden") check();
    };
    document.addEventListener("visibilitychange", back);
    window.addEventListener("pageshow", back);
    window.addEventListener("focus", back);
    window.addEventListener("online", back);
    check();
    return () => {
      done = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", back);
      window.removeEventListener("pageshow", back);
      window.removeEventListener("focus", back);
      window.removeEventListener("online", back);
    };
  }, [orderId]);

  return { order, setOrder, problem };
}
