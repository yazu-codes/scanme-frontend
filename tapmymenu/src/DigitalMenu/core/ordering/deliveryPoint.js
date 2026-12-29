// Keeps a delivery's written address and its point on the map in step.
//
// The guest can fill in either one first. The address is what counts; the point
// is extra help for the driver. So a point is only sent while it still belongs
// to the address: somebody ordering home from work must not send the driver to
// their office because the phone filled that in first.

export const EMPTY_DELIVERY = {
  address: "",
  point: null, // { lat, lng }
  found: "", // the address the map gave for the point
  chosen: false, // the guest put the pin there, not their phone's location
  stale: false, // the address was changed by hand and no longer fits the point
  entrance: "",
  floor: "",
  apartment: "",
};

const same = (text) => text.trim().toLowerCase();

// While the map knows no address for the point there is nothing to compare, and
// the guest can see the pin next to what they write.
const fits = (address, found) => found === "" || same(address).includes(same(found));

// The guest typed in the address field.
export function typeAddress(state, address) {
  return { ...state, address, stale: Boolean(state.point) && !fits(address, state.found) };
}

// The guest (chosen) or their phone's location put the pin somewhere.
export function movePoint(state, point, chosen = false) {
  return { ...state, point, stale: false, chosen };
}

// The map shows too much to point at a door.
export function clearPoint(state) {
  return { ...state, point: null, stale: false, chosen: false };
}

// The map found the address of a point. Never overwrites what the guest wrote,
// only an empty field or what an earlier point had filled in.
export function foundAddress(state, point, found) {
  if (state.point !== point) return state; // the pin has moved on
  if (state.stale) return state;
  const untouched = state.address.trim() === "" || state.address === state.found;
  if (untouched) return { ...state, found, address: found || state.address };
  // The guest already wrote an address. If they put the pin there themselves
  // they mean both; if their phone did, the pin has to match.
  return { ...state, found, stale: !state.chosen && !fits(state.address, found) };
}

const numbers = (text) => text.match(/\d+/g) || [];

// A place was found for the address the guest wrote. picked: they chose it from
// a list, so its full address replaces theirs, unless theirs has a number that
// the map doesn't know.
export function choosePlace(state, place, picked = false) {
  const known = numbers(place.address);
  const complete = numbers(state.address).every((n) => known.includes(n));
  return {
    ...state,
    address: picked && complete ? place.address : state.address,
    point: { lat: place.lat, lng: place.lng },
    found: place.address,
    chosen: true,
    stale: false,
  };
}

// They picked a street or a district without a number: leave it ready for the
// number to be written behind it, "ул. Пирин ".
export function awaitNumber(state, place) {
  return { ...state, address: `${place.address.split(",")[0]} ` };
}

const MAX_ADDRESS = 300; // the service's limit

// The address as one line. In Bulgarian whatever the guest reads: it is for the
// restaurant and its driver.
export function fullAddress({ address, entrance, floor, apartment }) {
  const inside = (label, value) => {
    // Some write "вх. Б" in the field that is already called that.
    const text = (value || "").replace(/^\s*(вход|вх|етаж|ет|апартамент|ап)(\.\s*|\s+)/i, "").trim();
    return text && `${label} ${text}`;
  };
  return [address.trim(), inside("вх.", entrance), inside("ет.", floor), inside("ап.", apartment)]
    .filter(Boolean)
    .join(", ")
    .slice(0, MAX_ADDRESS);
}

// What goes into the order.
export function deliveryFields(state) {
  const { point, stale } = state;
  const address = fullAddress(state);
  return point && !stale ? { address, lat: point.lat, lng: point.lng } : { address };
}

export function distanceKm(a, b) {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

// How far outside the place's delivery area the order would go: the distance
// from the place in km, or null when it is inside or nobody can tell.
export function beyondArea({ point, stale }, area) {
  if (!area || !area.radius_km || !point || stale) return null;
  const km = distanceKm(area, point);
  return km > area.radius_km ? km : null;
}
