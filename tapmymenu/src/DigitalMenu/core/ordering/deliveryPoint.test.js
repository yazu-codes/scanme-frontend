import {
  awaitNumber,
  beyondArea,
  choosePlace,
  clearPoint,
  deliveryFields,
  distanceKm,
  EMPTY_DELIVERY,
  foundAddress,
  fullAddress,
  movePoint,
  typeAddress,
} from "./deliveryPoint";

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

test("the entrance, floor and flat go on the same line, in Bulgarian", () => {
  const state = { ...located, entrance: " Б ", floor: "3", apartment: "" };
  expect(fullAddress(state)).toBe("ул. Работна 1, Благоевград, вх. Б, ет. 3");
  expect(fullAddress({ ...state, entrance: "вх. Б", floor: "Етаж 3", apartment: "12" })).toMatch(/, вх\. Б, ет\. 3, ап\. 12$/);
  expect(fullAddress({ ...state, address: "я".repeat(299) })).toHaveLength(300);
});

test("a place picked from the list replaces what was typed, unless the number would get lost", () => {
  const typed = typeAddress(EMPTY_DELIVERY, "пирин 5");
  const building = { ...home, address: "ул. Пирин 5, Благоевград", precision: "building" };
  const street = { ...home, address: "ул. Пирин, Благоевград", precision: "street" };
  expect(choosePlace(typed, building, true).address).toBe("ул. Пирин 5, Благоевград");
  expect(choosePlace(typed, building).address).toBe("пирин 5");
  expect(choosePlace(typed, street, true).address).toBe("пирин 5");
  expect(choosePlace(typeAddress(EMPTY_DELIVERY, "пири"), street, true).address).toBe("ул. Пирин, Благоевград");
});

test("zooming far out takes the point away and keeps the address", () => {
  expect(deliveryFields(clearPoint(located))).toEqual({ address: "ул. Работна 1, Благоевград" });
});

test("warns outside the delivery area only", () => {
  const area = { ...work, radius_km: 5 };
  expect(distanceKm(home, work)).toBeCloseTo(13.85, 1);
  expect(beyondArea(located, area)).toBeNull();
  expect(beyondArea(movePoint(located, home), area)).toBeCloseTo(13.85, 1);
  expect(beyondArea(movePoint(located, home), { ...area, radius_km: 0 })).toBeNull();
  expect(beyondArea(movePoint(located, home), undefined)).toBeNull();
  expect(beyondArea(EMPTY_DELIVERY, area)).toBeNull();
  expect(beyondArea({ ...movePoint(located, home), stale: true }, area)).toBeNull();
});

test("a street that was picked waits for its number", () => {
  const street = { ...home, address: "ул. Пирин, Благоевград", precision: "street" };
  const state = awaitNumber(choosePlace(typeAddress(EMPTY_DELIVERY, "пир"), street, true), street);
  expect(state).toMatchObject({ address: "ул. Пирин ", point: home, stale: false });
  // With the number the point isn't exact any more: it is looked up again.
  expect(typeAddress(state, "ул. Пирин 5").stale).toBe(true);
});
