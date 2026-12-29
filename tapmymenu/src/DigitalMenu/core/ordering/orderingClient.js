// Talks to the scanme-ordering service (REACT_APP_ORDERING_API_BASE, a host or
// a full address). Without it, menus simply have no order button.

const RAW = String(process.env.REACT_APP_ORDERING_API_BASE || "").trim().replace(/\/+$/, "");
export const ORDERING_API_BASE = RAW && !/^https?:\/\//.test(RAW) ? `https://${RAW}` : RAW;

// code: see scanme-ordering's README; "network" when there was no usable answer.
export class OrderingError extends Error {
  constructor(code, details) {
    super(code);
    this.code = code;
    this.details = details || {};
  }
}

// A request can be left without any answer, for example when the phone goes to
// sleep in the middle of it. Give up on it instead of waiting forever.
const ANSWER_MS = 15000;

async function request(path, options) {
  let res;
  let body;
  const giveUp = new AbortController();
  const timer = setTimeout(() => giveUp.abort(), ANSWER_MS);
  try {
    res = await fetch(`${ORDERING_API_BASE}${path}`, { cache: "no-store", ...options, signal: giveUp.signal });
    body = await res.json();
  } catch {
    throw new OrderingError("network");
  } finally {
    clearTimeout(timer);
  }
  if (!res.ok) throw new OrderingError(body.code || "network", body.details);
  return body;
}

function post(path, body) {
  return request(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export function placeOrder(order) {
  return post("/orders", order);
}

export function getOrder(id) {
  return request(`/orders/${encodeURIComponent(id)}`);
}

// Which map to show, { map: "osm" } or { map: "google", key }, and whether there
// are suggestions while typing (suggest). Decided by the service, so switching
// doesn't need a new version of this page. menu: the restaurant's url name; the
// service gets its streets ready.
const mapConfigs = {};
export function getMapConfig(menu) {
  mapConfigs[menu] =
    mapConfigs[menu] ||
    request(`/geocode/config?${new URLSearchParams({ menu })}`).catch(() => {
      delete mapConfigs[menu]; // ask again next time
      return { map: "osm" };
    });
  return mapConfigs[menu];
}

// Places are { address, lat, lng, precision: "building" | "street" | "area" }.
// where: { menu, map }. Streets around that restaurant come first; map is the
// one on the page, because Google's addresses only go with Google's map.
// near: { lat, lng } to look there first, or null.

// -> the place at a point, or null where there is no address.
export async function reverseGeocode(where, { lat, lng }) {
  return (await post("/geocode/reverse", { ...where, lat, lng })).place;
}

export async function searchAddress(where, query, near) {
  return (await post("/geocode/search", { ...where, query, lat: near?.lat, lng: near?.lng })).places;
}

// While typing. -> places, or with Google { id, address }: then placeOf has the
// rest. session is one uuid from the first letter until placeOf.
export async function suggestAddresses(where, query, near, session) {
  return (await post("/geocode/suggest", { ...where, query, session, lat: near?.lat, lng: near?.lng })).suggestions;
}

export async function placeOf(id, session) {
  return (await post("/geocode/place", { id, session })).place;
}

export function newRequestId() {
  // crypto.randomUUID only exists on https pages.
  if (window.crypto.randomUUID) return window.crypto.randomUUID();
  const b = window.crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const hex = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return hex.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
}
