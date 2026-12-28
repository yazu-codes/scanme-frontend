import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import "./ordering.css";
import { getLocaleCookie } from "../cookieUtils";
import useBackToClose from "../hooks/useBackToClose";
import useThemeLook from "../hooks/useThemeLook";
import { formatCents, matchesSearch, toCents } from "./cart";
import DeliveryMap from "./DeliveryMap";
import { choosePlace, deliveryFields, EMPTY_DELIVERY, foundAddress, movePoint, typeAddress } from "./deliveryPoint";
import { statusKey } from "./orderSteps";
import OrderStatus, { Total } from "./OrderStatus";
import STRINGS from "./strings";
import useOrdering from "./useOrdering";

// Ordering, under any theme: a button at the bottom of the screen that opens a
// sheet to pick dishes, say where to bring them and follow the order. It takes
// its colours and typeface from the theme (useThemeLook), so no theme has to
// know about it. DigitalMenu/index.jsx only renders it when the place accepts
// orders.
export default function OrderWidget({ urlname, orderTypes, categories, itemsByCategory, categoryOrder }) {
  const strings = STRINGS[getLocaleCookie() === "bg" ? "bg" : "en"];
  const { look, covered } = useThemeLook();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const buttonRef = useRef(null);
  const ordering = useOrdering({ urlname, categories, itemsByCategory, categoryOrder });
  const { groups, order, count, total } = ordering;

  if (groups.length === 0 && !order) return null;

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
          {order ? strings.short[statusKey(order)] : count ? `${strings.order} (${count}) ${formatCents(total)}` : strings.order}
        </span>
      </button>
      {open
        ? createPortal(
            <OrderSheet
              look={look}
              strings={strings}
              orderTypes={orderTypes}
              ordering={ordering}
              onClose={close}
              returnFocus={buttonRef}
            />,
            document.body
          )
        : null}
    </>
  );
}

function OrderSheet({ look, strings, orderTypes, ordering, onClose, returnFocus }) {
  const { order, count, total } = ordering;
  const [step, setStep] = useState("dishes");
  const [error, setError] = useState(null);
  const sheetRef = useRef(null);

  useBackToClose(true, onClose);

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
      const all = sheet.querySelectorAll("button:not(:disabled), input, textarea");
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

  const view = order ? "status" : step === "details" && count > 0 ? "details" : "dishes";

  return (
    <div className="tmm-order-overlay" style={look || undefined} onClick={onClose}>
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

        {error && view !== "status" ? (
          <p className="tmm-order-error" role="alert">
            {error}
          </p>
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
            orderTypes={orderTypes}
            lines={ordering.lines}
            total={total}
            onBack={() => {
              setError(null);
              setStep("dishes");
            }}
            onSubmit={async (type, customer) => {
              setError(null);
              try {
                await ordering.submit(type, customer);
                setStep("dishes");
              } catch (err) {
                const message = strings.errors[err.code] || strings.errors.other;
                setError(message(formatCents(err.details?.total_cents || 0)));
              }
            }}
          />
        ) : null}
        {view === "status" ? <Status strings={strings} order={order} onAgain={ordering.closeOrder} /> : null}
      </div>
    </div>
  );
}

function Dishes({ strings, ordering, onNext }) {
  const { groups, quantities, change, count, total } = ordering;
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
              {items.map((item) => {
                const quantity = quantities[item.id] || 0;
                return (
                  <li key={item.id} className="tmm-order-dish">
                    <div className="tmm-order-dish-text">
                      <span>{item.name}</span>
                      {item.description ? <small>{item.description}</small> : null}
                      <span className="tmm-order-price">{formatCents(toCents(item.price))}</span>
                    </div>
                    <div className="tmm-order-stepper">
                      {quantity > 0 ? (
                        <>
                          <button
                            type="button"
                            className="tmm-order-icon"
                            onClick={() => change(item, -1)}
                            aria-label={strings.remove(item.name)}
                          >
                            <Minus size={17} />
                          </button>
                          <span aria-live="polite">{quantity}</span>
                        </>
                      ) : null}
                      <button
                        type="button"
                        className="tmm-order-icon"
                        onClick={() => change(item, 1)}
                        aria-label={strings.add(item.name)}
                      >
                        <Plus size={17} />
                      </button>
                    </div>
                  </li>
                );
              })}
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

const EMPTY = { name: "", phone: "", table: "", room: "", note: "" };

function Details({ strings, orderTypes, lines, total, onBack, onSubmit }) {
  const [type, setType] = useState(orderTypes[0]);
  const [customer, setCustomer] = useState(EMPTY);
  const [place, setPlace] = useState(EMPTY_DELIVERY);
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
          {lines.map(({ item, quantity, cents }) => (
            <li key={item.id}>
              <span>
                {quantity} × {item.name}
              </span>
              <span className="tmm-order-price">{formatCents(cents)}</span>
            </li>
          ))}
        </ul>

        {orderTypes.length > 1 ? (
          <fieldset className="tmm-order-types">
            <legend>{strings.how}</legend>
            {orderTypes.map((t) => (
              <label key={t} className={t === type ? "is-on" : undefined}>
                <input type="radio" name="tmm-order-type" checked={t === type} onChange={() => setType(t)} />
                {strings.types[t]}
              </label>
            ))}
          </fieldset>
        ) : null}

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

function Status({ strings, order, onAgain }) {
  return (
    <>
      <div className="tmm-order-body">
        <OrderStatus strings={strings} order={order} />
      </div>
      <div className="tmm-order-foot">
        <Total strings={strings} cents={order.total_cents} />
        {order.status !== "pending" ? (
          <button type="button" className="tmm-order-main" onClick={onAgain}>
            {strings.again}
          </button>
        ) : null}
      </div>
    </>
  );
}
