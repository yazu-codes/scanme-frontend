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

// The guest picked a search result for the address they wrote.
export function choosePlace(state, place) {
  return { ...state, point: { lat: place.lat, lng: place.lng }, found: place.address, chosen: true, stale: false };
}

// What goes into the order.
export function deliveryFields({ address, point, stale }) {
  return point && !stale ? { address, lat: point.lat, lng: point.lng } : { address };
}
