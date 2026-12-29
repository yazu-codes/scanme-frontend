import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cartLines, orderableGroups, sumLines } from "./cart";
import { newRequestId, placeOrder } from "./orderingClient";
import useOrderStatus from "./useOrderStatus";

const MAX_QUANTITY = 50; // the service's limit
const KEEP_ORDER_MS = 12 * 60 * 60 * 1000;
const KEEP_EARLIER = 3;

export const isOver = (order) => ["delivered", "rejected", "cancelled"].includes(order.status);

// Storage can be unavailable (private mode, blocked): then things last until
// the page is closed.
function read(storage, key) {
  try {
    return JSON.parse(window[storage].getItem(key));
  } catch {
    return null;
  }
}
function write(storage, key, value) {
  try {
    if (value == null) window[storage].removeItem(key);
    else window[storage].setItem(key, JSON.stringify(value));
  } catch {
    // see above
  }
}

function readActiveOrder(key) {
  const saved = read("localStorage", key);
  return saved && saved.id && Date.now() - saved.at < KEEP_ORDER_MS ? saved.id : null;
}

function readEarlier(key) {
  const saved = read("localStorage", key);
  return Array.isArray(saved) ? saved.filter((o) => o && o.id && Date.now() - o.at < KEEP_ORDER_MS) : [];
}

// The guest's cart and their orders for one menu. All are kept on their phone,
// so they survive a reload and a language switch. `order` is the latest one;
// `earlier` are orders that were still on their way when they ordered again.
export default function useOrdering({ enabled, urlname, categories, itemsByCategory, categoryOrder }) {
  const cartKey = `tmm-cart:${urlname}`;
  const orderKey = `tmm-order:${urlname}`;
  const earlierKey = `tmm-orders-earlier:${urlname}`;
  const attemptKey = `tmm-order-attempt:${urlname}`;

  const [quantities, setQuantities] = useState(() => read("localStorage", cartKey) || {});
  // The total the service answered with when it differs from the menu on screen.
  const [newTotal, setNewTotal] = useState(null);
  const [orderId, setOrderId] = useState(() => readActiveOrder(orderKey));
  const [earlier, setEarlier] = useState(() => readEarlier(earlierKey));
  const { order, setOrder, problem } = useOrderStatus(enabled ? orderId : null);
  const sending = useRef(false);

  useEffect(() => write("localStorage", cartKey, quantities), [cartKey, quantities]);

  const groups = useMemo(
    () => orderableGroups(categories, itemsByCategory, categoryOrder),
    [categories, itemsByCategory, categoryOrder]
  );
  const lines = useMemo(() => cartLines(quantities, groups), [quantities, groups]);
  const { count, cents } = useMemo(() => sumLines(lines), [lines]);
  const total = newTotal ?? cents;

  const change = useCallback((item, by) => {
    setNewTotal(null);
    setQuantities((prev) => {
      const next = { ...prev };
      const quantity = Math.min(MAX_QUANTITY, (prev[item.id] || 0) + by);
      if (quantity > 0) next[item.id] = quantity;
      else delete next[item.id];
      return next;
    });
  }, []);

  // The order is gone from the service: forget it.
  useEffect(() => {
    if (problem !== "order_not_found") return;
    write("localStorage", orderKey, null);
    setOrderId(null);
    setOrder(null);
  }, [problem, orderKey, setOrder]);

  // -> the order. Throws an OrderingError when it wasn't accepted.
  async function submit(type, customer) {
    if (sending.current) return;
    sending.current = true;
    try {
      const body = {
        menu: urlname,
        type,
        customer,
        items: lines.map((line) => ({ item_id: line.item.id, quantity: line.quantity })),
        expected_total_cents: total,
      };
      // Sending the same order again (a lost answer, a reload) must not order
      // twice, so the same content keeps the same request id until it succeeds.
      const content = JSON.stringify(body);
      let attempt = read("sessionStorage", attemptKey);
      if (!attempt || attempt.content !== content) {
        attempt = { content, id: newRequestId() };
        write("sessionStorage", attemptKey, attempt);
      }

      const placed = await placeOrder({ ...body, request_id: attempt.id });
      write("sessionStorage", attemptKey, null);
      if (order && !isOver(order) && order.id !== placed.id) {
        const before = [{ id: order.id, at: Date.now() }, ...earlier].slice(0, KEEP_EARLIER);
        write("localStorage", earlierKey, before);
        setEarlier(before);
      }
      write("localStorage", orderKey, { id: placed.id, at: Date.now() });
      setOrder(placed);
      setOrderId(placed.id);
      setQuantities({});
      setNewTotal(null);
      return placed;
    } catch (err) {
      if (err.code === "price_changed") setNewTotal(err.details.total_cents);
      if (err.code === "items_unavailable") {
        const gone = new Set((err.details.item_ids || []).map(String));
        setNewTotal(null);
        setQuantities((prev) => Object.fromEntries(Object.entries(prev).filter(([id]) => !gone.has(id))));
      }
      throw err;
    } finally {
      sending.current = false;
    }
  }

  const closeOrder = useCallback(() => {
    write("localStorage", orderKey, null);
    setOrderId(null);
    setOrder(null);
  }, [orderKey, setOrder]);

  return { groups, lines, quantities, count, total, change, submit, order, earlier, closeOrder };
}
