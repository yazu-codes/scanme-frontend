// The map behind the pin, from OpenStreetMap or Google. The pin itself stays in
// the middle of the box (DeliveryAddress.jsx): guests move the map under it, which
// is easier with a finger than dragging a pin.
//
// createMap(kind, box, { key, center, zoom, onMoveStart, onMoved }) gives
//   show(point, zoom)      goes there, zooming in to at least that; with a
//                          third argument true, exactly to it
//   setAccuracy(point, m)  a circle around the phone's location, or null
//   setArea(center, km)    how far the place delivers, or null
//   remove()
// onMoved(point, zoom) is only called when the guest moved it.

const TILES = process.env.REACT_APP_MAP_TILES_URL || "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
const TAP_ZOOM = 17;
const LOAD_MS = 8000;

const ACCURACY = { weight: 1, color: "#1a66d6", fillColor: "#1a66d6", fillOpacity: 0.12 };
const AREA = { weight: 2, color: "#555", opacity: 0.6 };

// About a metre and a half: rounding, not a movement.
export function samePlace(a, b) {
  return Boolean(a && b) && Math.abs(a.lat - b.lat) < 0.000015 && Math.abs(a.lng - b.lng) < 0.00002;
}

export function createMap(kind, box, options) {
  return kind === "google" ? googleMap(box, options) : leafletMap(box, options);
}

async function leafletMap(box, { center, zoom, onMoveStart, onMoved }) {
  const [module] = await Promise.all([import("leaflet"), import("leaflet/dist/leaflet.css")]);
  const L = module.default || module;
  const map = L.map(box, {
    // The page scrolls with the wheel; the map zooms with its buttons. Zooming
    // never moves the pin off its place.
    scrollWheelZoom: false,
    touchZoom: "center",
    doubleClickZoom: "center",
  }).setView(center, zoom);
  map.attributionControl.setPrefix(false);
  L.tileLayer(TILES, { maxZoom: 19, attribution: ATTRIBUTION }).addTo(map);

  const middle = () => {
    const { lat, lng } = map.getCenter().wrap();
    return { lat, lng };
  };
  let last = middle(); // where we put it, or already told about
  let ours = false; // moving it ourselves
  const show = (point, wanted, exact) => {
    ours = true;
    map.setView(point, exact ? wanted : Math.max(map.getZoom(), wanted), { animate: false });
    ours = false;
    last = middle();
  };
  map.on("dragstart", onMoveStart);
  map.on("moveend", () => {
    const now = middle();
    if (ours || samePlace(now, last)) return;
    last = now;
    onMoved(now, map.getZoom());
  });
  map.on("click", (e) => {
    show(e.latlng.wrap(), TAP_ZOOM);
    onMoved(middle(), map.getZoom());
  });

  let accuracy = null;
  let area = null;
  const circle = (old, point, radius, style) => {
    if (old) old.remove();
    return point ? L.circle(point, { ...style, radius, interactive: false }).addTo(map) : null;
  };
  return {
    show,
    setAccuracy: (point, metres) => {
      accuracy = circle(accuracy, point, metres, ACCURACY);
    },
    setArea: (point, km) => {
      area = circle(area, point, km * 1000, { ...AREA, fill: false });
    },
    remove: () => map.remove(),
  };
}

let google = null;

function loadGoogle(key) {
  google =
    google ||
    new Promise((resolve, reject) => {
      const fail = () => {
        google = null;
        reject(new Error("google maps can't be loaded"));
      };
      const timer = setTimeout(fail, LOAD_MS);
      window.tmmGoogleMaps = () => {
        clearTimeout(timer);
        resolve(window.google.maps);
      };
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?${new URLSearchParams({
        key,
        language: "bg",
        region: "BG",
        loading: "async",
        callback: "tmmGoogleMaps",
      })}`;
      script.async = true;
      script.onerror = fail;
      document.head.appendChild(script);
    });
  return google;
}

async function googleMap(box, { key, center, zoom, onMoveStart, onMoved, onBroken }) {
  // Google calls this when it doesn't accept the key, after it has loaded.
  window.gm_authFailure = onBroken;
  const maps = await loadGoogle(key);
  const map = new maps.Map(box, {
    center,
    zoom,
    disableDefaultUI: true,
    zoomControl: true,
    clickableIcons: false,
    gestureHandling: "greedy", // one finger moves the map
    scrollwheel: false,
  });
  const middle = () => map.getCenter().toJSON();
  let last = center;
  const show = (point, wanted, exact) => {
    const next = exact ? wanted : Math.max(map.getZoom(), wanted);
    if (next !== map.getZoom()) map.setZoom(next);
    map.setCenter(point);
    last = middle();
  };
  map.addListener("dragstart", onMoveStart);
  map.addListener("idle", () => {
    const now = middle();
    if (samePlace(now, last)) return;
    last = now;
    onMoved(now, map.getZoom());
  });
  map.addListener("click", (e) => {
    show(e.latLng.toJSON(), TAP_ZOOM);
    onMoved(last, map.getZoom());
  });

  let accuracy = null;
  let area = null;
  const circle = (old, point, radius, { weight, color, fillOpacity = 0 }) => {
    if (old) old.setMap(null);
    if (!point) return null;
    return new maps.Circle({
      map, center: point, radius, clickable: false,
      strokeWeight: weight, strokeColor: color, strokeOpacity: 0.6, fillColor: color, fillOpacity,
    });
  };
  return {
    show,
    setAccuracy: (point, metres) => {
      accuracy = circle(accuracy, point, metres, ACCURACY);
    },
    setArea: (point, km) => {
      area = circle(area, point, km * 1000, AREA);
    },
    remove: () => {
      maps.event.clearInstanceListeners(map);
      box.replaceChildren();
    },
  };
}
