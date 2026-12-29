// When a place takes orders. The hours come with the menu: for each order type,
// for "mon" to "sun", [{ open: "10:00", close: "22:00" }]. If close isn't after
// open it is on the next day; the same time twice is 24 hours. No times: closed.
//
// This only decides what the page shows. scanme-ordering checks every order
// with the same rules (internal/menus/hours.go).

const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
// The places' clock (orders.timezone in scanme-ordering), whatever the phone's is.
const TIME_ZONE = "Europe/Sofia";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// { day: 0 (Sunday) to 6, minutes since midnight } at the place
export function placeTime(date) {
  const part = Object.fromEntries(clock.formatToParts(date).map(({ type, value }) => [type, value]));
  return { day: DAYS.indexOf(part.weekday.toLowerCase()), minutes: Number(part.hour) * 60 + Number(part.minute) };
}

function toMinutes(time) {
  const [, h, m] = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time) || [];
  return h === undefined ? null : Number(h) * 60 + Number(m);
}

function rangesOn(week, day) {
  return (week?.[DAYS[(day + 7) % 7]] || [])
    .map(({ open, close }) => ({ from: toMinutes(open), to: toMinutes(close), open }))
    .filter(({ from, to }) => from !== null && to !== null);
}

export function isOpen(week, { day, minutes }) {
  return (
    rangesOn(week, day).some(({ from, to }) => minutes >= from && (minutes < to || to <= from)) ||
    // What started yesterday and goes on after midnight.
    rangesOn(week, day - 1).some(({ from, to }) => to <= from && minutes < to)
  );
}

// { days: from today, day, time: "10:00" }, or null when there are no hours.
export function nextOpening(week, { day, minutes }) {
  for (let days = 0; days <= 7; days++) {
    const next = rangesOn(week, day + days)
      .filter(({ from }) => days > 0 || from > minutes)
      .sort((a, b) => a.from - b.from)[0];
    if (next) return { days, day: (day + days) % 7, time: next.open };
  }
  return null;
}

// Splits the order types a place has into those open now and those opening
// later, soonest first. Types without hours are in neither.
export function orderTypesAt(types, hours, now) {
  const open = types.filter((type) => isOpen(hours?.[type], now));
  const later = types
    .filter((type) => !open.includes(type))
    .map((type) => ({ type, next: nextOpening(hours?.[type], now) }))
    .filter(({ next }) => next);
  const order = ({ next }) => next.days * 1440 + toMinutes(next.time);
  return { open, later: later.sort((a, b) => order(a) - order(b)) };
}

// The service's details.opens_at, "2026-12-28T18:00:00+02:00", as nextOpening
// gives it.
export function openingFrom(iso, now) {
  const at = new Date(iso);
  if (!iso || Number.isNaN(at.getTime())) return null;
  const { day, minutes } = placeTime(at);
  const pad = (n) => String(n).padStart(2, "0");
  const today = placeTime(now);
  const minutesAhead = (at - now) / 60000;
  // Whole days between the two dates at the place, whatever the time of day.
  const days = Math.max(0, Math.round((minutesAhead + today.minutes - minutes) / 1440));
  return { days, day, time: `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}` };
}
