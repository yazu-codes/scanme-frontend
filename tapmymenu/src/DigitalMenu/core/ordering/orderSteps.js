// What to tell the guest about an order's status.

// The key of the texts in strings.js. A status this version doesn't know yet
// (the service was updated first) reads as confirmed: every later status is a
// step after that.
export function statusKey({ status, type }) {
  if (status === "delivered" && type !== "delivery") return "served";
  const known = ["pending", "confirmed", "preparing", "picked_up", "delivered", "rejected", "cancelled"];
  return known.includes(status) ? status : "confirmed";
}

// The steps of an order as [{ key, state }], state being "done", "current" or
// "next". Empty for orders that were declined or cancelled.
export function orderSteps(order) {
  const steps =
    order.type === "delivery" || order.status === "picked_up"
      ? ["pending", "confirmed", "preparing", "picked_up", order.type === "delivery" ? "delivered" : "served"]
      : ["pending", "confirmed", "preparing", "served"];
  const now = steps.indexOf(statusKey(order));
  if (now < 0) return [];
  return steps.map((key, i) => ({ key, state: i < now ? "done" : i === now ? "current" : "next" }));
}
