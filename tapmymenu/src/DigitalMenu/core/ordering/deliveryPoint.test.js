import { choosePlace, deliveryFields, EMPTY_DELIVERY, foundAddress, movePoint, typeAddress } from "./deliveryPoint";

const home = { lat: 42.1, lng: 23.1 };
const work = { lat: 42.2, lng: 23.2 };
const located = foundAddress(movePoint(EMPTY_DELIVERY, work), work, "ул. Работна 1, Благоевград");

test("the phone's location fills in the address and is sent with it", () => {
  expect(deliveryFields(located)).toEqual({ address: "ул. Работна 1, Благоевград", ...work });
});

test("adding an entrance and a floor keeps the point", () => {
  const state = typeAddress(located, "ул. Работна 1, Благоевград, вх. Б, ет. 3");
  expect(deliveryFields(state).lat).toBe(work.lat);
});

test("ordering to another address drops the point", () => {
  const state = typeAddress(located, "ул. Домашна 7");
  expect(state.stale).toBe(true);
  expect(deliveryFields(state)).toEqual({ address: "ул. Домашна 7" });
});

test("moving the pin or finding the address makes the point count again, without touching the text", () => {
  const typed = typeAddress(located, "ул. Домашна 7");
  expect(deliveryFields(foundAddress(movePoint(typed, home, true), home, "ул. Друга 9"))).toEqual({ address: "ул. Домашна 7", ...home });
  expect(deliveryFields(choosePlace(typed, { ...home, address: "ул. Домашна 7, Благоевград" }))).toEqual({
    address: "ул. Домашна 7",
    ...home,
  });
});

test("moving the pin updates an address that came from the map", () => {
  const state = foundAddress(movePoint(located, home), home, "ул. Домашна 7");
  expect(state.address).toBe("ул. Домашна 7");
});

test("without address lookups the point is still sent with what the guest writes", () => {
  const state = typeAddress(foundAddress(movePoint(EMPTY_DELIVERY, work), work, ""), "ул. Работна 1");
  expect(deliveryFields(state)).toEqual({ address: "ул. Работна 1", ...work });
});

test("a late answer for an earlier point is ignored", () => {
  const moved = movePoint(movePoint(EMPTY_DELIVERY, work), home);
  expect(foundAddress(moved, work, "ул. Работна 1")).toBe(moved);
});

test("typing before the address is found keeps the guest's text", () => {
  const typed = typeAddress(movePoint(EMPTY_DELIVERY, work), "ул. Домашна 7");
  expect(deliveryFields(foundAddress(typed, work, "ул. Работна 1"))).toEqual({ address: "ул. Домашна 7" });
});
