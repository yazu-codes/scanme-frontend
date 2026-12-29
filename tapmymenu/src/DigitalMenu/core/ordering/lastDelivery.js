// The guest's last delivery address, kept on their phone after an order so they
// don't have to find it again. Only offered, never filled in by itself.
const KEY = "tmm-last-delivery";
const KEEP_MS = 180 * 24 * 60 * 60 * 1000;

export function saveDelivery({ customer, place }) {
  const { name, phone } = customer;
  if (place.stale) place = { ...place, point: null, found: "", stale: false };
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), name, phone, place }));
  } catch {
    // Not allowed here: they write it again next time.
  }
}

export function readDelivery() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY));
    return saved?.place?.address && Date.now() - saved.at < KEEP_MS ? saved : null;
  } catch {
    return null;
  }
}

export function forgetDelivery() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // see above
  }
}
