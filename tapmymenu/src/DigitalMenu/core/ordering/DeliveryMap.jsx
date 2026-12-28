import React, { useCallback, useEffect, useRef, useState } from "react";
import { LocateFixed, Search } from "lucide-react";
import { findGuest, whereToAllow } from "./locate";
import { reverseGeocode, searchAddress } from "./orderingClient";

// The map under the delivery address: asks the phone where the guest is, shows
// a pin they can move, and finds the address they wrote. Everything here is
// optional; when the map, the location or the lookups don't work, the guest
// just writes their address.
//
// Leaflet is only downloaded when a guest chooses delivery.

const TILES = process.env.REACT_APP_MAP_TILES_URL || "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
const START = { center: [42.7, 25.3], zoom: 6 }; // Bulgaria, until we know better
const CLOSE = 17;
const EXACT_M = 150;
const NO_ANSWER_MS = 30000;
const LOOKUP_DELAY_MS = 600; // wait until the pin rests

const PIN =
  '<svg viewBox="0 0 32 42" width="32" height="42" aria-hidden="true"><path d="M16 1C7.7 1 1 7.6 1 15.8 1 27 16 41 16 41s15-14 15-25.2C31 7.6 24.3 1 16 1z" fill="#c81e1e" stroke="#fff" stroke-width="2"/><circle cx="16" cy="16" r="5.5" fill="#fff"/></svg>';

// address: the written address, for "find on the map"
// point:   { lat, lng } or null
// stale:   the address no longer belongs to the point
// onAsk:   whether to ask for the location without a press of the button
export default function DeliveryMap({ strings, address, point, stale, onAsk, onMove, onFound, onChoose }) {
  const boxRef = useRef(null);
  const mapRef = useRef(null); // { L, map, marker }
  const [mapState, setMapState] = useState("loading"); // loading | ready | failed
  const [message, setMessage] = useState(null); // a key of strings.map
  const [searching, setSearching] = useState(false);
  const [places, setPlaces] = useState([]);
  const [area, setArea] = useState(null); // roughly where the guest is
  const alive = useRef(true);
  const lookup = useRef(null);
  const silence = useRef(null);
  const attempt = useRef(0);
  const pointRef = useRef(point);
  pointRef.current = point;

  const move = useCallback(
    (next, chosen) => {
      attempt.current += 1; // an answer from the phone comes too late now
      setPlaces([]);
      setMessage(null);
      onMove(next, chosen);
      clearTimeout(lookup.current);
      lookup.current = setTimeout(async () => {
        try {
          const place = await reverseGeocode(next);
          if (alive.current) onFound(next, place ? place.address : "");
        } catch {
          // No address for this point: the guest writes it.
        }
      }, LOOKUP_DELAY_MS);
    },
    [onMove, onFound]
  );
  const moveRef = useRef(move);
  moveRef.current = move;

  const locate = useCallback(async () => {
    attempt.current += 1;
    const mine = attempt.current;
    const outdated = () => !alive.current || mine !== attempt.current;
    setMessage("waiting");
    // Some browsers never answer when their question is ignored. The answer
    // still counts if it comes later.
    clearTimeout(silence.current);
    silence.current = setTimeout(() => {
      if (!outdated()) setMessage((now) => (now === "waiting" ? "unavailable" : now));
    }, NO_ANSWER_MS);
    try {
      const { lat, lng, accuracy } = await findGuest();
      if (outdated()) return;
      if (accuracy > EXACT_M) {
        // Computers often only know the town. Show it, but leave the exact
        // place to the guest.
        setArea({ lat, lng });
        setMessage("rough");
        return;
      }
      moveRef.current({ lat, lng }, false);
    } catch (err) {
      if (!outdated()) setMessage(err.message);
    }
  }, []);

  useEffect(() => {
    alive.current = true;
    // Choosing delivery is what asks for the location, but only once: after
    // that it's the button.
    if (!pointRef.current && onAsk()) locate();
    return () => {
      alive.current = false;
      clearTimeout(lookup.current);
      clearTimeout(silence.current);
    };
  }, [locate, onAsk]);

  useEffect(() => {
    let map = null;
    let gone = false;
    Promise.all([import("leaflet"), import("leaflet/dist/leaflet.css")])
      .then(([module]) => {
        if (gone || !boxRef.current) return;
        const L = module.default || module;
        // The page scrolls with the wheel; the map zooms with its buttons.
        map = L.map(boxRef.current, { scrollWheelZoom: false }).setView(START.center, START.zoom);
        map.attributionControl.setPrefix(false);
        L.tileLayer(TILES, { maxZoom: 19, attribution: ATTRIBUTION }).addTo(map);
        const icon = L.divIcon({ html: PIN, className: "tmm-order-pin", iconSize: [32, 42], iconAnchor: [16, 41] });
        const marker = L.marker(START.center, { icon, draggable: true, keyboard: false });
        const toPoint = ({ lat, lng }) => ({ lat, lng });
        marker.on("dragend", () => moveRef.current(toPoint(marker.getLatLng()), true));
        map.on("click", (e) => moveRef.current(toPoint(e.latlng.wrap()), true));
        mapRef.current = { map, marker };
        setMapState("ready");
      })
      .catch(() => {
        // For example an old page after a new version was published.
        if (!gone) setMapState("failed");
      });
    return () => {
      gone = true;
      mapRef.current = null;
      if (map) map.remove();
    };
  }, []);

  useEffect(() => {
    if (mapState === "ready" && area && !pointRef.current) mapRef.current.map.setView(area, 14);
  }, [mapState, area]);

  // Show the point, wherever it came from.
  useEffect(() => {
    if (mapState !== "ready" || !mapRef.current) return;
    const { map, marker } = mapRef.current;
    if (!point) {
      marker.remove();
      return;
    }
    marker.setLatLng(point).addTo(map);
    marker.setOpacity(stale ? 0.4 : 1);
    if (map.getZoom() < 14) map.setView(point, CLOSE);
    else if (!map.getBounds().pad(-0.1).contains(point)) map.panTo(point);
  }, [mapState, point, stale]);

  async function find() {
    attempt.current += 1; // the guest means the address they wrote
    setSearching(true);
    setPlaces([]);
    setMessage(null);
    try {
      const found = await searchAddress(address, pointRef.current || area);
      if (!alive.current) return;
      if (found.length === 0) setMessage("notFound");
      else if (found.length === 1) onChoose(found[0]);
      else setPlaces(found);
    } catch {
      if (alive.current) setMessage("searchFailed");
    }
    if (alive.current) setSearching(false);
  }

  const text = strings.map;
  return (
    <div className="tmm-order-map-block">
      <div className="tmm-order-map-tools">
        <button type="button" className={point ? undefined : "is-first"} onClick={locate}>
          <LocateFixed size={17} aria-hidden="true" />
          {text.locate}
        </button>
        <button type="button" onClick={find} disabled={searching || address.trim().length < 3}>
          <Search size={17} aria-hidden="true" />
          {searching ? text.searching : text.find}
        </button>
      </div>

      <div aria-live="polite">
        {message === "denied" ? (
          <div className="tmm-order-notice">
            <strong>{text.denied}</strong>
            <p>{text.allow[whereToAllow(window.navigator)]}</p>
            <p>{text.otherwise}</p>
          </div>
        ) : message ? (
          <p className="tmm-order-notice">{text[message]}</p>
        ) : null}
        {stale ? <p className="tmm-order-muted">{text.stale}</p> : null}
      </div>

      {places.length > 0 ? (
        <ul className="tmm-order-places" aria-label={text.which}>
          {places.map((place, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => {
                  setPlaces([]);
                  onChoose(place);
                }}
              >
                {place.address}
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {mapState === "failed" ? null : (
        <>
          <div className="tmm-order-map" ref={boxRef} role="application" aria-label={text.label} />
          <p className="tmm-order-muted">{text.hint}</p>
        </>
      )}
    </div>
  );
}
