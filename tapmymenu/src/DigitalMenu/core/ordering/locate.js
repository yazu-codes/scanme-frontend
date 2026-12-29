// Asking the phone where the guest is.
//
// A browser asks the guest only while the answer is still open. Once location
// is off for the browser or was refused for this site it says "denied" at once
// and shows nothing, so the guest has to be told where to turn it on.

const ANSWER_MS = 10000; // starts once the guest has allowed it
// The first answer is often a guess from the network around; GPS gets better in
// the seconds after it. Keep listening until it is good or this long.
const GOOD_M = 20;
const REFINE_MS = 8000;

function ask(options) {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, options);
  });
}

const toPlace = ({ coords }) => ({ lat: coords.latitude, lng: coords.longitude, accuracy: coords.accuracy });

// -> the best position; onBetter gets each one that is better than before.
function listen(onBetter, signal) {
  return new Promise((resolve, reject) => {
    let best = null;
    let timer = null;
    let watch = null;
    let over = false;
    const finish = (error) => {
      if (over) return;
      over = true;
      clearTimeout(timer);
      if (watch !== null) navigator.geolocation.clearWatch(watch);
      if (best) resolve(best);
      else reject(error);
    };
    signal.addEventListener("abort", () => finish(new Error("stopped")));
    watch = navigator.geolocation.watchPosition(
      (position) => {
        if (over) return;
        const place = toPlace(position);
        if (!best || place.accuracy < best.accuracy) {
          best = place;
          onBetter(place);
        }
        if (best.accuracy <= GOOD_M) finish();
        else if (!timer) timer = setTimeout(finish, REFINE_MS);
      },
      finish,
      { enableHighAccuracy: true, timeout: ANSWER_MS, maximumAge: 10000 }
    );
    // The first answer can come before there is a watch to clear.
    if (over) navigator.geolocation.clearWatch(watch);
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

// -> { lat, lng, accuracy in metres }, or throws "denied", "dismissed" or
// "unavailable" as the error's message. onBetter gets the first position right
// away and then every better one. Can stay silent while the browser's question
// is open; signal stops it.
export async function findGuest(onBetter, signal) {
  if (!navigator.geolocation) throw new Error("unavailable");
  const askedAt = Date.now();
  try {
    return await listen(onBetter, signal);
  } catch (err) {
    if (err.code === 1) throw new Error(await refusal(askedAt));
    if (signal.aborted) throw err;
    // No GPS indoors: the phone may still know it from the Wi-Fi around it.
    try {
      const place = toPlace(await ask({ enableHighAccuracy: false, timeout: ANSWER_MS, maximumAge: 300000 }));
      onBetter(place);
      return place;
    } catch (again) {
      throw new Error(again.code === 1 ? await refusal(askedAt) : "unavailable");
    }
  }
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
