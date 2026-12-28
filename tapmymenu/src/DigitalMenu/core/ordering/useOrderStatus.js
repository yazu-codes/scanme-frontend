import { useEffect, useState } from "react";
import { getOrder } from "./orderingClient";

const POLL_PENDING_MS = 8000;
const POLL_DECIDED_MS = 15000;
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
    let stopped = false;
    let timer = null;
    async function poll() {
      let wait = POLL_PENDING_MS;
      try {
        const latest = await getOrder(orderId);
        if (stopped) return;
        setProblem(null);
        setOrder(latest);
        if (latest.status === "rejected" || latest.status === "cancelled") return;
        if (latest.status === "delivered") wait = POLL_DELIVERED_MS;
        else if (latest.status !== "pending") wait = POLL_DECIDED_MS;
      } catch (err) {
        if (stopped) return;
        const missing = err.code === "order_not_found";
        setProblem(missing ? err.code : "network");
        if (missing) return;
      }
      timer = setTimeout(poll, wait);
    }
    poll();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [orderId]);

  return { order, setOrder, problem };
}
