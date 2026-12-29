import React from "react";
import { Minus, Plus } from "lucide-react";
import "./ordering.css";
import { canOrder } from "./cart";
import { useDishOrdering } from "./OrderingContext";

const stop = (e) => e.stopPropagation();

// The + (and − with the number once there is one) on a dish. Themes put it on
// their cards, rows and dish details; it takes the text colour around it.
// `under` puts it below the price, with the description beside it, for rows that
// have no room next to the name. Renders nothing when the place doesn't take orders now or the dish has no price.
//
// Cards open the dish when tapped, so taps and keys stay in here.
export default function AddToOrder({ item, under, className }) {
  const ordering = useDishOrdering();
  if (!ordering || !canOrder(item)) return null;
  const classes = ["tmm-add", under && "is-under", className].filter(Boolean).join(" ");
  return (
    <span className={classes} onClick={stop} onKeyDown={stop} onPointerUp={stop}>
      <Stepper item={item} {...ordering} />
    </span>
  );
}

export function Stepper({ item, quantities, change, strings }) {
  const quantity = quantities[item.id] || 0;
  return (
    <span className="tmm-order-stepper">
      {quantity > 0 ? (
        <>
          <button type="button" className="tmm-order-icon" onClick={() => change(item, -1)} aria-label={strings.remove(item.name)}>
            <Minus size={17} aria-hidden="true" />
          </button>
          <span aria-live="polite">{quantity}</span>
        </>
      ) : null}
      <button type="button" className="tmm-order-icon" onClick={() => change(item, 1)} aria-label={strings.add(item.name)}>
        <Plus size={17} aria-hidden="true" />
      </button>
    </span>
  );
}
