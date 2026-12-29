import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronRight, Clock, ExternalLink, ShoppingBag, X } from "lucide-react";
import "./ordering.css";
import { getLocaleCookie } from "../cookieUtils";
import useBackToClose from "../hooks/useBackToClose";
import useThemeLook from "../hooks/useThemeLook";
import { Stepper } from "./AddToOrder";
import { formatCents, matchesSearch, toCents } from "./cart";
import DeliveryMap from "./DeliveryMap";
import { choosePlace, deliveryFields, EMPTY_DELIVERY, foundAddress, movePoint, typeAddress } from "./deliveryPoint";
import { openingFrom } from "./orderHours";
import { statusKey } from "./orderSteps";
import OrderStatus, { Total } from "./OrderStatus";
import { openOrderTab, orderPath } from "./orderTab";
import STRINGS from "./strings";
import { useSharedOrdering } from "./OrderingContext";
import useKeyboardRoom from "./useKeyboardRoom";
import { isOver } from "./useOrdering";

const EMPTY = { name: "", phone: "", table: "", room: "", note: "" };

// Ordering, under any theme: a button at the bottom of the screen that opens a
// sheet to pick dishes, say where to bring them and follow the order. It takes
// its colours and typeface from the theme (useThemeLook). The themes' part is
// the +/− on their dishes (AddToOrder). DigitalMenu/index.jsx only renders this
// when the place accepts orders, inside OrderingProvider.
//
// Outside the ordering hours there is a notice instead of the button. A guest
// with an order underway still gets the button, to follow it.
export default function OrderWidget() {
  const strings = STRINGS[getLocaleCookie() === "bg" ? "bg" : "en"];
  const { look, covered } = useThemeLook();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const buttonRef = useRef(null);
  // What the guest has filled in, for when they close the sheet to add a dish.
  const draft = useRef({ type: null, customer: EMPTY, place: EMPTY_DELIVERY, asked: false });
  const ordering = useSharedOrdering();
  const { groups, order, openTypes, laterTypes, total } = ordering;
  const closed = openTypes.length === 0;
  const count = closed ? 0 : ordering.count;

  if (groups.length === 0 && !order) return null;
  if (closed && !order && !open) {
    if (laterTypes.length === 0) return null; // no hours set: not taking orders yet
    return (
      <p className={`tmm-order-btn is-notice${covered ? " is-covered" : ""}`} style={look || undefined}>
        <Clock size={18} aria-hidden="true" />
        <span>{strings.opens(strings.openingText(laterTypes[0].next))}</span>
      </p>
    );
  }

  return (
    <>
      <button
        type="button"
        ref={buttonRef}
        className={`tmm-order-btn${covered || open ? " is-covered" : ""}`}
        style={look || undefined}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        <ShoppingBag size={19} aria-hidden="true" />
        <span aria-live="polite">
          {count ? `${strings.order} (${count}) ${formatCents(total)}` : order ? strings.short[statusKey(order)] : strings.order}
        </span>
      </button>
      {open
        ? createPortal(
            <OrderSheet
              look={look}
              strings={strings}
              ordering={ordering}
              draft={draft}
              onClose={close}
              returnFocus={buttonRef}
            />,
            document.body
          )
        : null}
    </>
  );
}

function OrderSheet({ look, strings, ordering, draft, onClose, returnFocus }) {
  const { order, count, openTypes, laterTypes } = ordering;
  const closed = openTypes.length === 0;
  // Dishes that were added on the menu come first, then the order underway.
  const [step, setStep] = useState(count > 0 && !closed ? "details" : null);
  const [error, setError] = useState(null);
  const sheetRef = useRef(null);

  const room = useKeyboardRoom();
  const typing = Boolean(room);

  useBackToClose(true, onClose);

  // Keep the field the guest is typing in between the title and the keyboard.
  useEffect(() => {
    const field = document.activeElement;
    const body = typing && field && field.closest(".tmm-order-body");
    if (!body) return;
    const { top, height } = field.getBoundingClientRect();
    const box = body.getBoundingClientRect();
    body.scrollTop += top + height / 2 - (box.top + box.height / 2);
  }, [typing]);

  // The docked chat steps aside and the page behind doesn't scroll.
  useEffect(() => {
    const root = document.documentElement;
    const overflow = document.body.style.overflowY;
    root.classList.add("tmm-sheet-open");
    document.body.style.overflowY = "hidden";
    return () => {
      root.classList.remove("tmm-sheet-open");
      document.body.style.overflowY = overflow;
    };
  }, []);

  // Keyboard: focus starts in the sheet, stays in it and goes back afterwards.
  useEffect(() => {
    const sheet = sheetRef.current;
    const button = returnFocus.current;
    sheet.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const all = sheet.querySelectorAll("button:not(:disabled), a[href], input, textarea");
      const first = all[0];
      const last = all[all.length - 1];
      const outside = !sheet.contains(document.activeElement) || document.activeElement === sheet;
      if (e.shiftKey && (outside || document.activeElement === first)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (outside || document.activeElement === last)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (button) button.focus({ preventScroll: true });
    };
  }, [onClose, returnFocus]);

  let view = step || (order ? "status" : "dishes");
  if (view === "status" && !order) view = "dishes";
  if (view === "details" && count === 0) view = "dishes";
  if (view !== "status" && closed) view = "closed"; // also when it closes meanwhile

  return (
    <div
      className={`tmm-order-overlay${typing ? " is-typing" : ""}`}
      style={{ ...look, ...(room ? { ...room, bottom: "auto" } : null) }}
      onClick={onClose}
    >
      <div
        className="tmm-order-sheet"
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label={strings.title}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tmm-order-head">
          <h2>{strings.title}</h2>
          <button type="button" className="tmm-order-icon" onClick={onClose} aria-label={strings.close}>
            <X size={20} />
          </button>
        </div>

        {order && view !== "status" ? (
          <button type="button" className="tmm-order-latest" onClick={() => setStep("status")}>
            <span>
              {strings.latest}: <strong>{strings.short[statusKey(order)]}</strong>
            </span>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        ) : null}
        {error && (view === "dishes" || view === "details") ? (
          <p className="tmm-order-error" role="alert">
            {error}
          </p>
        ) : null}

        {view === "closed" ? (
          <div className="tmm-order-body">
            <p role="status">
              {laterTypes.length > 0
                ? strings.closedUntil(strings.openingText(laterTypes[0].next))
                : strings.closed}
            </p>
          </div>
        ) : null}
        {view === "dishes" ? (
          <Dishes
            strings={strings}
            ordering={ordering}
            onNext={() => {
              setError(null);
              setStep("details");
            }}
          />
        ) : null}
        {view === "details" ? (
          <Details
            strings={strings}
            ordering={ordering}
            draft={draft}
            onBack={() => {
              setError(null);
              setStep("dishes");
            }}
            onSubmit={async (type, customer) => {
              setError(null);
              const tab = openOrderTab(strings.sending);
              try {
                const placed = await ordering.submit(type, customer);
                tab.show(placed.id);
                draft.current = { ...draft.current, customer: { ...draft.current.customer, note: "" } };
                setStep("status");
              } catch (err) {
                tab.close();
                if (err.code === "ordering_closed") {
                  // The page thought it was open: an old page or a wrong clock.
                  const next = openingFrom(err.details.opens_at, new Date());
                  setError(next ? strings.closedUntil(strings.openingText(next)) : strings.closed);
                  return;
                }
                const message = strings.errors[err.code] || strings.errors.other;
                setError(message(formatCents(err.details?.total_cents || 0)));
              }
            }}
          />
        ) : null}
        {view === "status" ? (
          <Status
            strings={strings}
            ordering={ordering}
            onAgain={() => {
              if (isOver(order)) ordering.closeOrder();
              setError(null);
              setStep(count > 0 ? "details" : "dishes");
            }}
          />
        ) : null}
      </div>
    </div>
  );
}

function Dishes({ strings, ordering, onNext }) {
  const { groups, count, total } = ordering;
  const [query, setQuery] = useState("");
  const found = groups
    .map((group) => ({ ...group, items: group.items.filter((item) => matchesSearch(item, query)) }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      <div className="tmm-order-search">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={strings.search}
          aria-label={strings.search}
        />
      </div>
      <div className="tmm-order-body">
        {found.length === 0 ? <p className="tmm-order-muted">{strings.nothing}</p> : null}
        {found.map(({ category, items }) => (
          <section key={category}>
            <h3>{category}</h3>
            <ul>
              {items.map((item) => (
                <li key={item.id} className="tmm-order-dish">
                  <div className="tmm-order-dish-text">
                    <span>{item.name}</span>
                    {item.description ? <small>{item.description}</small> : null}
                    <span className="tmm-order-price">{formatCents(toCents(item.price))}</span>
                  </div>
                  <Stepper item={item} strings={strings} {...ordering} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="tmm-order-foot">
        <Total strings={strings} cents={total} />
        <button type="button" className="tmm-order-main" disabled={count === 0} onClick={onNext}>
          {strings.next}
        </button>
      </div>
    </>
  );
}

function Details({ strings, ordering, draft, onBack, onSubmit }) {
  const { lines, total, openTypes, laterTypes } = ordering;
  const [chosen, setType] = useState(draft.current.type);
  const type = openTypes.includes(chosen) ? chosen : openTypes[0];
  const [customer, setCustomer] = useState(draft.current.customer);
  const [place, setPlace] = useState(draft.current.place);
  useEffect(() => {
    draft.current = { ...draft.current, type, customer, place };
  }, [draft, type, customer, place]);
  // The first time delivery is chosen asks for the location, later the button.
  const onAsk = useCallback(() => {
    const first = !draft.current.asked;
    draft.current.asked = true;
    return first;
  }, [draft]);
  const onMove = useCallback((point, chosen) => setPlace((p) => movePoint(p, point, chosen)), []);
  const onFound = useCallback((point, address) => setPlace((p) => foundAddress(p, point, address)), []);
  const onChoose = useCallback((found) => setPlace((p) => choosePlace(p, found)), []);
  const [sending, setSending] = useState(false);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const delivery = type === "delivery";

  const field = (name, props = {}) => (
    <label className="tmm-order-field">
      <span>
        {strings[name]}
        {name !== "note" && !props.required ? ` (${strings.optional})` : ""}
      </span>
      <input
        value={name === "address" ? place.address : customer[name]}
        onChange={(e) => {
          // Read now: the updater can run after the event is over.
          const { value } = e.target;
          if (name === "address") setPlace((p) => typeAddress(p, value));
          else setCustomer((c) => ({ ...c, [name]: value }));
        }}
        {...props}
      />
    </label>
  );

  async function submit(e) {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    await onSubmit(type, delivery ? { ...customer, ...deliveryFields(place) } : customer);
    if (alive.current) setSending(false);
  }

  return (
    <form className="tmm-order-form" onSubmit={submit}>
      <div className="tmm-order-body">
        <ul className="tmm-order-lines">
          {lines.map(({ item, cents }) => (
            <li key={item.id} className="tmm-order-dish">
              <div className="tmm-order-dish-text">
                <span>{item.name}</span>
                <span className="tmm-order-price">{formatCents(cents)}</span>
              </div>
              <Stepper item={item} strings={strings} {...ordering} />
            </li>
          ))}
        </ul>

        {openTypes.length > 1 ? (
          <fieldset className="tmm-order-types">
            <legend>{strings.how}</legend>
            {openTypes.map((t) => (
              <label key={t} className={t === type ? "is-on" : undefined}>
                <input type="radio" name="tmm-order-type" checked={t === type} onChange={() => setType(t)} />
                {strings.types[t]}
              </label>
            ))}
          </fieldset>
        ) : null}
        {laterTypes.map(({ type: t, next }) => (
          <p key={t} className="tmm-order-muted tmm-order-later">
            <Clock size={16} aria-hidden="true" />
            {strings.types[t]}: {strings.openingText(next)}
          </p>
        ))}

        {type === "table" ? field("table", { required: true, maxLength: 30 }) : null}
        {type === "room" ? field("room", { required: true, maxLength: 30 }) : null}
        {delivery ? (
          <>
            {field("address", { required: true, maxLength: 300, autoComplete: "street-address" })}
            <DeliveryMap
              strings={strings}
              address={place.address}
              point={place.point}
              stale={place.stale}
              onAsk={onAsk}
              onMove={onMove}
              onFound={onFound}
              onChoose={onChoose}
            />
          </>
        ) : null}
        {field("name", { required: delivery, maxLength: 100, autoComplete: "name" })}
        {field("phone", {
          required: delivery,
          maxLength: 30,
          type: "tel",
          autoComplete: "tel",
          // At least 6 digits, like the service asks for deliveries.
          pattern: delivery ? "(.*[0-9]){6,}.*" : undefined,
        })}
        {field("note", { maxLength: 500, placeholder: strings.notePlaceholder })}
        <p className="tmm-order-muted">{strings.payment}</p>
      </div>
      <div className="tmm-order-foot">
        <Total strings={strings} cents={total} />
        <button type="submit" className="tmm-order-main" disabled={sending}>
          {sending ? strings.sending : strings.send}
        </button>
        <button type="button" className="tmm-order-link" onClick={onBack} disabled={sending}>
          {strings.back}
        </button>
      </div>
    </form>
  );
}

function Status({ strings, ordering, onAgain }) {
  const { order, earlier, count, openTypes } = ordering;
  return (
    <>
      <div className="tmm-order-body">
        <OrderStatus strings={strings} order={order} />
        {earlier.map(({ id }) => (
          <a key={id} className="tmm-order-earlier" href={orderPath(id)} target="_blank" rel="noopener noreferrer">
            {strings.earlier}
            <ChevronRight size={18} aria-hidden="true" />
          </a>
        ))}
      </div>
      <div className="tmm-order-foot">
        <Total strings={strings} cents={order.total_cents} />
        <a className="tmm-order-main" href={orderPath(order.id)} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={18} aria-hidden="true" />
          {strings.follow}
        </a>
        {openTypes.length > 0 ? (
          <button type="button" className="tmm-order-link" onClick={onAgain}>
            {count > 0 ? strings.toCart(count) : strings.again}
          </button>
        ) : null}
      </div>
    </>
  );
}
