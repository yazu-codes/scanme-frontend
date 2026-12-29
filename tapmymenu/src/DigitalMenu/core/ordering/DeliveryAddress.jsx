import React, { useCallback, useEffect, useRef, useState } from "react";
import { History, LocateFixed, Search, X } from "lucide-react";
import { createMap } from "./deliveryMaps";
import {
  awaitNumber,
  beyondArea,
  choosePlace,
  clearPoint,
  distanceKm,
  foundAddress,
  fullAddress,
  movePoint,
  typeAddress,
} from "./deliveryPoint";
import { forgetDelivery, readDelivery } from "./lastDelivery";
import { findGuest, isIos, whereToAllow } from "./locate";
import {
  getMapConfig,
  newRequestId,
  placeOf,
  reverseGeocode,
  searchAddress,
  suggestAddresses,
} from "./orderingClient";

// Where to deliver: the address, a map with a pin on the door, and the
// entrance, floor and flat. The guest can start with any of them: write the
// address and the map goes there, or put the pin somewhere (by hand or with the
// phone's location) and the address is filled in.
//
// Only the address is needed. When the map, the location or the lookups don't
// work, the guest just writes it. The map is only downloaded for deliveries.

const BULGARIA = { center: { lat: 42.7, lng: 25.3 }, zoom: 7 };
const TOWN_ZOOM = 14;
const AREA_ZOOM = 15;
const STREET_ZOOM = 17;
const DOOR_ZOOM = 18;
const MIN_PIN_ZOOM = 14; // further out the pin could be anywhere in town
const ROUGH_M = 150; // a location worse than this is only the part of town
const FAIR_M = 30; // worse than this the guest should check the pin
const SAVED_WITHIN_KM = 50; // an address in another town is of no use here
const NO_ANSWER_MS = 30000;
const LOOKUP_DELAY_MS = 600; // wait until the pin rests
const TYPING_DELAY_MS = 200;
const LEAVE_DELAY_MS = 300; // a button that was tapped goes first
const MIN_SEARCH = 5;
const MIN_SUGGEST = 2;

const PIN = (
  <svg viewBox="0 0 32 42" width="32" height="42" aria-hidden="true">
    <path
      d="M16 1C7.7 1 1 7.6 1 15.8 1 27 16 41 16 41s15-14 15-25.2C31 7.6 24.3 1 16 1z"
      fill="#c81e1e"
      stroke="#fff"
      strokeWidth="2"
    />
    <circle cx="16" cy="16" r="5.5" fill="#fff" />
  </svg>
);

// menu:    the restaurant's url name
// place, setPlace: the state of deliveryPoint.js
// area:    where the restaurant is and how far it delivers, or nothing
// onAsk:   whether to ask for the location without a press of the button
// onSaved: the guest wants their last address again
export default function DeliveryAddress({ strings, menu, place, setPlace, area, onAsk, onSaved }) {
  const text = strings.map;
  const { address, point, stale } = place;
  const boxRef = useRef(null);
  const inputRef = useRef(null);
  const mapRef = useRef(null);
  const [config, setConfig] = useState(null); // which map, see getMapConfig
  const [mapState, setMapState] = useState("loading"); // loading | ready | failed
  const [lifted, setLifted] = useState(false); // the map is being moved
  const [message, setMessage] = useState(null); // { key of strings.map, value }
  const [searching, setSearching] = useState(false);
  const [choices, setChoices] = useState([]); // places or suggestions
  const [typing, setTyping] = useState(false); // choices are for an unfinished address
  const [rough, setRough] = useState(null); // about where the guest is
  const [saved, setSaved] = useState(readDelivery);

  const alive = useRef(true);
  const attempt = useRef(0); // of finding an address; older answers don't count
  const locating = useRef(null); // AbortController
  const timers = useRef({});
  const shown = useRef(null); // the point the map is already at
  const zoom = useRef(DOOR_ZOOM);
  const session = useRef(null);
  const searched = useRef(address); // no need to look it up again
  const latest = useRef();
  latest.current = { place, area, rough, where: { menu, map: config?.map || "osm" } };

  const near = () => {
    const now = latest.current;
    return now.place.point || now.rough || now.area || null;
  };
  const later = (name, delay, run) => {
    clearTimeout(timers.current[name]);
    timers.current[name] = setTimeout(() => alive.current && run(), delay);
  };

  // The guest does something else: whatever is still on its way is too late.
  const interrupt = useCallback(() => {
    attempt.current += 1;
    if (locating.current) locating.current.abort();
    locating.current = null;
    Object.values(timers.current).forEach(clearTimeout);
    setChoices([]);
    setSearching(false);
    setMessage(null);
  }, []);

  const putPin = useCallback(
    (next, chosen) => {
      setPlace((p) => movePoint(p, next, chosen));
      later("lookup", LOOKUP_DELAY_MS, async () => {
        try {
          const found = await reverseGeocode(latest.current.where, next);
          if (!alive.current) return;
          setPlace((p) => {
            const filled = foundAddress(p, next, found ? found.address : "");
            if (!filled.stale) searched.current = filled.address;
            return filled;
          });
        } catch {
          // No address for this point: the guest writes it.
        }
      });
    },
    [setPlace]
  );

  const locate = useCallback(async () => {
    interrupt();
    const stop = new AbortController();
    locating.current = stop;
    setMessage({ key: "waiting" });
    // Some browsers never answer when their question is ignored. The answer
    // still counts if it comes later.
    later("silence", NO_ANSWER_MS, () =>
      setMessage((now) => (now?.key === "waiting" ? { key: "unavailable" } : now))
    );
    const current = () => alive.current && !stop.signal.aborted;
    const isRough = ({ accuracy }) => accuracy > ROUGH_M;
    try {
      const best = await findGuest((position) => {
        if (!current()) return;
        const here = { lat: position.lat, lng: position.lng };
        setMessage({ key: "refining" });
        if (isRough(position)) {
          // Computers often only know the town. Show it, but leave the exact
          // place to the guest.
          setRough(here);
          return;
        }
        zoom.current = DOOR_ZOOM;
        putPin(here, false);
        if (mapRef.current) mapRef.current.setAccuracy(here, position.accuracy);
      }, stop.signal);
      if (!current()) return;
      if (isRough(best)) setMessage({ key: isIos(window.navigator) ? "roughIos" : "rough" });
      else if (best.accuracy > FAIR_M) setMessage({ key: "accuracy", value: Math.round(best.accuracy / 5) * 5 });
      else setMessage(null);
    } catch (err) {
      if (current()) setMessage({ key: err.message });
    }
  }, [interrupt, putPin]);

  const offerSaved =
    saved &&
    !address.trim() &&
    !point &&
    (!area || !saved.place.point || distanceKm(area, saved.place.point) < SAVED_WITHIN_KM);

  useEffect(() => {
    alive.current = true;
    const running = timers.current;
    // Choosing delivery is what asks for the location, but only once, and not
    // when there is an address to offer: after that it's the button.
    if (!latest.current.place.point && !offerSaved && onAsk()) locate();
    getMapConfig(menu).then((found) => alive.current && setConfig(found));
    return () => {
      alive.current = false;
      if (locating.current) locating.current.abort();
      Object.values(running).forEach(clearTimeout);
    };
    // Once, when delivery is chosen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const events = useRef();
  events.current = {
    onMoveStart: () => {
      interrupt();
      setLifted(true);
    },
    onMoved: (next, atZoom) => {
      interrupt();
      setLifted(false);
      shown.current = next;
      mapRef.current?.setAccuracy(null);
      if (atZoom < MIN_PIN_ZOOM) {
        setPlace(clearPoint);
        setMessage({ key: "zoomIn" });
      } else putPin(next, true);
    },
  };

  useEffect(() => {
    if (!config || !boxRef.current) return undefined;
    let gone = false;
    let map = null;
    const failed = () => {
      if (gone) return;
      if (config.map === "google") {
        setMapState("loading");
        // Ours has its own suggestions, if the restaurant is on the map.
        setConfig({ map: "osm", suggest: Boolean(latest.current.area) });
      } else setMapState("failed"); // for example an old page after a new version
    };
    const now = latest.current;
    const start = now.place.point
      ? { center: now.place.point, zoom: DOOR_ZOOM }
      : now.rough || now.area
      ? { center: now.rough || { lat: now.area.lat, lng: now.area.lng }, zoom: TOWN_ZOOM }
      : BULGARIA;
    createMap(config.map, boxRef.current, {
      ...start,
      key: config.key,
      onMoveStart: () => events.current.onMoveStart(),
      onMoved: (...args) => events.current.onMoved(...args),
      onBroken: failed,
    }).then((made) => {
      map = made;
      if (gone) {
        map.remove();
        return;
      }
      shown.current = now.place.point;
      mapRef.current = map;
      setMapState("ready");
    }, failed);
    return () => {
      gone = true;
      mapRef.current = null;
      if (map) map.remove();
    };
  }, [config]);

  // Go where the guest is, wherever that came from.
  useEffect(() => {
    if (mapState !== "ready" || !mapRef.current || !point || point === shown.current) return;
    shown.current = point;
    mapRef.current.show(point, zoom.current);
  }, [mapState, point]);
  useEffect(() => {
    if (mapState === "ready" && rough && !latest.current.place.point) mapRef.current?.show(rough, TOWN_ZOOM);
  }, [mapState, rough]);
  useEffect(() => {
    if (mapState === "ready" && area?.radius_km) mapRef.current?.setArea(area, area.radius_km);
  }, [mapState, area]);

  function choose(found, picked) {
    interrupt();
    mapRef.current?.setAccuracy(null);
    zoom.current = found.precision === "building" ? DOOR_ZOOM : STREET_ZOOM;
    setPlace((p) => {
      const next = choosePlace(p, found, picked);
      searched.current = next.address;
      return next;
    });
    if (found.precision !== "building") setMessage({ key: "streetOnly" });
  }

  async function find() {
    interrupt();
    const mine = attempt.current;
    const query = latest.current.place.address;
    searched.current = query;
    setSearching(true);
    try {
      const found = await searchAddress(latest.current.where, query, near());
      if (!alive.current || mine !== attempt.current) return;
      setSearching(false);
      const [first] = found;
      const alike = found.filter((p) => p.precision === first.precision);
      if (!first) setMessage({ key: "notFound" });
      else if (first.precision === "area") {
        mapRef.current?.show(first, TOWN_ZOOM, true);
        setMessage({ key: "areaOnly" });
      } else if (alike.length === 1) choose(first, false);
      else {
        setTyping(false);
        setChoices(alike);
      }
    } catch {
      if (!alive.current || mine !== attempt.current) return;
      setSearching(false);
      setMessage({ key: "searchFailed" });
    }
  }

  async function suggest() {
    const mine = attempt.current;
    const query = latest.current.place.address.trim();
    if (query.length < MIN_SUGGEST) return;
    session.current = session.current || newRequestId();
    try {
      const found = await suggestAddresses(latest.current.where, query, near(), session.current);
      if (!alive.current || mine !== attempt.current) return;
      setTyping(true);
      setChoices(found);
    } catch {
      // They can still press the button.
    }
  }

  async function pick(choice) {
    if (!choice.id) {
      const unfinished = typing && choice.needs_number;
      choose(choice, true);
      if (unfinished) {
        // Now the number: keep writing behind the street.
        setMessage(null);
        setPlace((p) => {
          const next = awaitNumber(choice.precision === "area" ? clearPoint(p) : p, choice);
          searched.current = next.address;
          return next;
        });
        if (choice.precision === "area") mapRef.current?.show(choice, AREA_ZOOM, true);
        inputRef.current?.focus();
      }
      return;
    }
    interrupt();
    const mine = attempt.current;
    setPlace((p) => ({ ...typeAddress(p, choice.address), found: "" }));
    searched.current = choice.address;
    try {
      const found = await placeOf(choice.id, session.current);
      if (alive.current && mine === attempt.current && found) choose(found, true);
    } catch {
      // The address is there, only the pin isn't.
    }
    session.current = null;
  }

  function type(value) {
    interrupt();
    setPlace((p) => typeAddress(p, value));
    if (config?.suggest) later("suggest", TYPING_DELAY_MS, suggest);
  }

  // They are done writing: put the pin there without another tap.
  function leave() {
    const mine = attempt.current;
    later("leave", LEAVE_DELAY_MS, () => {
      const now = latest.current.place;
      const known = now.address.trim() === searched.current.trim() || (now.point && !now.stale);
      if (mine === attempt.current && !known && now.address.trim().length >= MIN_SEARCH) find();
    });
  }

  const beyond = beyondArea(place, area);
  const extra = (name) => (
    <label className="tmm-order-field">
      <span>{text[name]}</span>
      <input
        value={place[name]}
        maxLength={8}
        autoComplete="off"
        onChange={(e) => {
          const { value } = e.target;
          setPlace((p) => ({ ...p, [name]: value }));
        }}
      />
    </label>
  );

  return (
    <div className="tmm-order-address">
      {offerSaved ? (
        <div className="tmm-order-saved">
          <button type="button" onClick={() => onSaved(saved)}>
            <History size={18} aria-hidden="true" />
            <span>
              <small>{text.saved}</small>
              {fullAddress(saved.place)}
            </span>
          </button>
          <button
            type="button"
            aria-label={text.forget}
            onClick={() => {
              forgetDelivery();
              setSaved(null);
            }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <div className="tmm-order-field tmm-order-find">
        <label htmlFor="tmm-order-address">
          <span>{strings.address}</span>
        </label>
        <input
          id="tmm-order-address"
          ref={inputRef}
          value={address}
          required
          maxLength={240}
          autoComplete={config?.suggest ? "off" : "street-address"}
          placeholder={text.placeholder}
          enterKeyHint="search"
          onChange={(e) => type(e.target.value)}
          onBlur={leave}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return;
            e.preventDefault(); // looks it up, doesn't send the order
            if (address.trim().length >= MIN_SUGGEST) find();
          }}
        />
        <button
          type="button"
          className={searching ? "is-busy" : undefined}
          onClick={find}
          disabled={searching || address.trim().length < MIN_SUGGEST}
          aria-label={searching ? text.searching : text.find}
          title={text.find}
        >
          <Search size={20} aria-hidden="true" />
        </button>
      </div>

      {choices.length > 0 ? (
        <div className="tmm-order-places">
          {typing ? null : <p className="tmm-order-muted">{text.which}</p>}
          <ul aria-label={text.which}>
            {choices.map((choice) => (
              <li key={choice.id || choice.address}>
                <button type="button" onClick={() => pick(choice)}>
                  {choice.address}
                </button>
              </li>
            ))}
          </ul>
          {choices[0].id ? <small>Google Maps</small> : null}
        </div>
      ) : null}

      <div className="tmm-order-map-tools">
        <button type="button" className={point ? undefined : "is-first"} onClick={locate}>
          <LocateFixed size={17} aria-hidden="true" />
          {text.locate}
        </button>
      </div>

      <div aria-live="polite">
        {message?.key === "denied" ? (
          <div className="tmm-order-notice">
            <strong>{text.denied}</strong>
            <p>{text.allow[whereToAllow(window.navigator)]}</p>
            <p>{text.otherwise}</p>
          </div>
        ) : message ? (
          <p className="tmm-order-notice">
            {typeof text[message.key] === "function" ? text[message.key](message.value) : text[message.key]}
          </p>
        ) : null}
        {stale && !searching && !message && choices.length === 0 ? <p className="tmm-order-notice">{text.stale}</p> : null}
        {beyond !== null ? <p className="tmm-order-notice">{text.beyond(beyond)}</p> : null}
        {point && !stale && address.trim() && !/\d/.test(address) ? (
          <p className="tmm-order-notice">{text.number}</p>
        ) : null}
      </div>

      {mapState === "failed" ? null : (
        <>
          <div className={`tmm-order-map${lifted ? " is-moving" : ""}${point && !stale ? "" : " is-open"}`}>
            <div ref={boxRef} key={config?.map} role="application" aria-label={text.label} />
            <span className="tmm-order-pin">{PIN}</span>
          </div>
          <p className="tmm-order-muted">{text.hint}</p>
        </>
      )}

      <div className="tmm-order-inside">
        {extra("entrance")}
        {extra("floor")}
        {extra("apartment")}
      </div>
    </div>
  );
}
