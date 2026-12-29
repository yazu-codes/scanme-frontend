import { isOpen, nextOpening, openingFrom, orderTypesAt, placeTime } from "./orderHours";

const range = (open, close) => ({ open, close });
// The same cases as in scanme-ordering's hours_test.go; keep them in step.
const week = {
  mon: [range("18:00", "22:00"), range("10:00", "14:30")], // in any order
  fri: [range("18:00", "02:00")],
  sun: [range("00:00", "00:00")], // all day
};
// Winter time in Sofia; 2026-12-28 is a Monday.
const at = (local) => placeTime(new Date(`${local.replace(" ", "T")}:30+02:00`));

test.each([
  ["2026-12-28 09:59", false, 0, "10:00"],
  ["2026-12-28 10:00", true, 0, "18:00"],
  ["2026-12-28 14:29", true, 0, "18:00"],
  ["2026-12-28 14:30", false, 0, "18:00"],
  ["2026-12-28 22:00", false, 4, "18:00"],
  ["2026-12-29 12:00", false, 3, "18:00"],
  ["2027-01-01 23:30", true, 2, "00:00"],
  ["2027-01-02 01:59", true, 1, "00:00"],
  ["2027-01-02 02:00", false, 1, "00:00"],
  ["2027-01-03 00:00", true, 1, "10:00"],
  ["2027-01-03 23:59", true, 1, "10:00"],
  ["2027-01-04 00:00", false, 0, "10:00"],
])("%s", (local, open, days, time) => {
  expect(isOpen(week, at(local))).toBe(open);
  expect(nextOpening(week, at(local))).toMatchObject({ days, time });
});

test("no hours is closed for good", () => {
  for (const none of [undefined, null, {}, { mon: [] }, { mon: null }, { mon: [range("", "")] }, { mon: [range("25:00", "26:00")] }]) {
    expect(isOpen(none, at("2026-12-28 12:00"))).toBe(false);
    expect(nextOpening(none, at("2026-12-28 12:00"))).toBeNull();
  }
});

test("open once a week and just closed: a week ahead", () => {
  expect(nextOpening({ mon: [range("10:00", "11:00")] }, at("2026-12-28 12:00"))).toEqual({ days: 7, day: 1, time: "10:00" });
});

test("the place's clock counts, also in summer", () => {
  expect(placeTime(new Date("2026-07-06T21:30:00Z"))).toEqual({ day: 2, minutes: 30 });
  expect(placeTime(new Date("2026-12-28T21:30:00Z"))).toEqual({ day: 1, minutes: 23 * 60 + 30 });
});

test("each order type has its own hours", () => {
  const hours = { table: { mon: [range("10:00", "23:00")] }, delivery: { mon: [range("11:00", "21:00")] } };
  const types = ["table", "room", "delivery"];
  expect(orderTypesAt(types, hours, at("2026-12-28 12:00"))).toEqual({ open: ["table", "delivery"], later: [] });
  expect(orderTypesAt(types, hours, at("2026-12-28 10:30"))).toMatchObject({ open: ["table"], later: [{ type: "delivery", next: { days: 0, time: "11:00" } }] });
  expect(orderTypesAt(types, hours, at("2026-12-28 23:30")).later.map((l) => l.type)).toEqual(["table", "delivery"]);
  expect(orderTypesAt(types, undefined, at("2026-12-28 12:00"))).toEqual({ open: [], later: [] });
});

test("reads the opening time in the service's answer", () => {
  const now = new Date("2026-12-28T23:30:00+02:00");
  expect(openingFrom("2026-12-29T10:00:00+02:00", now)).toEqual({ days: 1, day: 2, time: "10:00" });
  expect(openingFrom("2026-12-28T23:45:00+02:00", now)).toEqual({ days: 0, day: 1, time: "23:45" });
  expect(openingFrom("2027-01-04T10:00:00+02:00", now)).toEqual({ days: 7, day: 1, time: "10:00" });
  expect(openingFrom(undefined, now)).toBeNull();
});
