import React, { useEffect, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { formatCents } from "./cart";
import { orderSteps, statusKey } from "./orderSteps";

export function Total({ strings, cents }) {
  return (
    <p className="tmm-order-total">
      <span>{strings.total}</span>
      <strong>{formatCents(cents)}</strong>
    </p>
  );
}

// What happened to an order, the way to find it again, and what's in it. Used
// in the order sheet and on the order's own page.
export default function OrderStatus({ strings, order }) {
  const [title, text] = strings.status[statusKey(order)];
  const steps = orderSteps(order);
  return (
    <>
      <div className="tmm-order-status" role="status">
        <h3>{title}</h3>
        <p>{text}</p>
        {steps.length > 0 ? (
          <ol className="tmm-order-steps" aria-label={strings.steps}>
            {steps.map(({ key, state }) => (
              <li key={key} className={`is-${state}`} aria-current={state === "current" ? "step" : undefined}>
                {key === "pending" ? strings.sent : strings.short[key]}
              </li>
            ))}
          </ol>
        ) : null}
        {order.owner_note ? (
          <p className="tmm-order-reply">
            <span>{strings.reply}</span>
            {order.owner_note}
          </p>
        ) : null}
      </div>
      {order.tracking_url ? <TrackingLink strings={strings.tracking} url={order.tracking_url} /> : null}
      <ul className="tmm-order-lines">
        {order.items.map((item, i) => (
          <li key={i}>
            <span>
              {item.quantity} × {item.name}
            </span>
            <span className="tmm-order-price">{formatCents(item.unit_cents * item.quantity)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function TrackingLink({ strings, url }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy(e) {
    const field = e.currentTarget.closest(".tmm-order-link-box").querySelector("input");
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Not allowed here: leave the link selected so the guest can copy it.
      field.focus();
      field.select();
    }
  }

  return (
    <div className="tmm-order-link-box">
      <p>{strings.text}</p>
      <input readOnly value={url} aria-label={strings.label} onFocus={(e) => e.target.select()} />
      <div className="tmm-order-map-tools">
        <button type="button" onClick={copy}>
          {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
          <span aria-live="polite">{copied ? strings.copied : strings.copy}</span>
        </button>
        {navigator.share ? (
          <button type="button" onClick={() => navigator.share({ title: strings.label, url }).catch(() => {})}>
            <Share2 size={17} aria-hidden="true" />
            {strings.share}
          </button>
        ) : null}
      </div>
    </div>
  );
}
