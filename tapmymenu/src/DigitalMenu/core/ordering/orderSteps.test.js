import { orderSteps, statusKey } from "./orderSteps";
import STRINGS from "./strings";

const line = (order) => orderSteps(order).map((s) => `${s.key}:${s.state}`).join(" ");

test("a delivery is picked up on the way", () => {
  expect(line({ type: "delivery", status: "picked_up" })).toBe(
    "pending:done confirmed:done preparing:done picked_up:current delivered:next"
  );
});

test("a table order is served, not picked up", () => {
  expect(line({ type: "table", status: "preparing" })).toBe("pending:done confirmed:done preparing:current served:next");
  expect(line({ type: "table", status: "delivered" })).toBe("pending:done confirmed:done preparing:done served:current");
});

test("declined orders have no steps, unknown statuses don't break", () => {
  expect(orderSteps({ type: "table", status: "rejected" })).toEqual([]);
  expect(statusKey({ type: "table", status: "something_new" })).toBe("confirmed");
});

test("every status has its texts in both languages", () => {
  for (const type of ["table", "room", "delivery"]) {
    for (const status of ["pending", "confirmed", "preparing", "picked_up", "delivered", "rejected", "cancelled"]) {
      for (const lang of ["bg", "en"]) {
        const key = statusKey({ type, status });
        expect(STRINGS[lang].status[key]).toHaveLength(2);
        expect(STRINGS[lang].short[key]).toBeTruthy();
      }
    }
  }
});
