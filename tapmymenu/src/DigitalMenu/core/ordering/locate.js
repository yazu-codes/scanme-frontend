// Asking the phone where the guest is.
//
// A browser asks the guest only while the answer is still open. Once location
// is off for the browser or was refused for this site it says "denied" at once
// and shows nothing, so the guest has to be told where to turn it on.

const ANSWER_MS = 10000; // starts once the guest has allowed it

function ask(options) {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, options);
  });
}

// Nobody reads a question and answers it this fast: it was never shown.
const TOO_FAST_MS = 600;

async function refusal(askedAt) {
  // Also when the browser says the answer is still open: that's only about this
  // site, while location can be off for the browser in the phone's settings.
  if (Date.now() - askedAt < TOO_FAST_MS) return "denied";
  try {
    // Still open: the guest closed the question without answering.
    const { state } = await navigator.permissions.query({ name: "geolocation" });
    return state === "prompt" ? "dismissed" : "denied";
  } catch {
    return "denied";
  }
}

// -> { lat, lng, accuracy }, or throws "denied", "dismissed" or "unavailable"
// as the error's message. Can stay silent while the browser's question is open.
export async function findGuest() {
  if (!navigator.geolocation) throw new Error("unavailable");
  let position;
  const askedAt = Date.now();
  try {
    position = await ask({ enableHighAccuracy: true, timeout: ANSWER_MS, maximumAge: 60000 });
  } catch (err) {
    if (err.code === 1) throw new Error(await refusal(askedAt));
    // No GPS indoors: the phone may still know it from the Wi-Fi around it.
    try {
      position = await ask({ enableHighAccuracy: false, timeout: ANSWER_MS, maximumAge: 300000 });
    } catch (again) {
      throw new Error(again.code === 1 ? await refusal(askedAt) : "unavailable");
    }
  }
  const { latitude, longitude, accuracy } = position.coords;
  return { lat: latitude, lng: longitude, accuracy };
}

export function isIos({ userAgent, platform, maxTouchPoints }) {
  // iPads say they are Macs.
  return /iPhone|iPad|iPod/.test(userAgent) || (platform === "MacIntel" && maxTouchPoints > 1);
}

// Which instructions fit this browser: "inApp" | "ios" | "android" | "computer".
export function whereToAllow(nav) {
  const ua = nav.userAgent;
  const ios = isIos(nav);
  // Links opened inside Viber, Facebook, Instagram… use the app's own browser.
  if (/FBAN|FBAV|Instagram|Viber|TikTok|musical_ly|; wv\)/.test(ua) || (ios && !/Safari\//.test(ua))) return "inApp";
  if (ios) return "ios";
  return /Android/.test(ua) ? "android" : "computer";
}
