import { cartLines, orderableGroups, sumLines, toCents } from "./cart";

const items = {
  Soups: [{ id: 1, name: "Tarator", price: 4.35 }],
  Mains: [
    { id: 2, name: "Moussaka", price: 8.1 },
    { id: 3, name: "Ask the staff", price: 0 },
    { name: "Old API without ids", price: 5 },
  ],
  Extras: [{ id: 4, name: "Free water", price: 0 }],
};
const names = Object.keys(items);

test("prices become whole cents", () => {
  expect(toCents(4.35)).toBe(435);
  expect(toCents(1.005 * 100)).toBe(10050);
  expect(toCents("8.10")).toBe(810);
  expect(toCents(null)).toBe(0);
  expect(toCents("по договаряне")).toBe(0);
});

test("only dishes that can be ordered are offered, in the owner's order", () => {
  const order = JSON.stringify([{ label: "Food", children: [{ label: "Mains" }] }, "Soups"]);
  const groups = orderableGroups(names, items, order);
  expect(groups.map((g) => g.category)).toEqual(["Mains", "Soups"]);
  expect(groups[0].items.map((i) => i.id)).toEqual([2]);
});

test("a broken category order keeps the menu's own order", () => {
  expect(orderableGroups(names, items, "{oops").map((g) => g.category)).toEqual(["Soups", "Mains"]);
});

test("the cart adds up and drops dishes that left the menu", () => {
  const lines = cartLines({ 1: 2, 2: 1, 99: 5 }, orderableGroups(names, items));
  expect(sumLines(lines)).toEqual({ count: 3, cents: 1680 });
});
