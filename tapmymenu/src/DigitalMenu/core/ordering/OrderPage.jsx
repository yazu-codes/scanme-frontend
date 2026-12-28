import React, { useEffect } from "react";
import "./ordering.css";
import { getLocaleCookie } from "../cookieUtils";
import { ORDERING_API_BASE } from "./orderingClient";
import { statusKey } from "./orderSteps";
import OrderStatus, { Total } from "./OrderStatus";
import STRINGS from "./strings";
import useOrderStatus from "./useOrderStatus";

// tapmy.menu/order/<id>: the page behind an order's tracking link. It works on
// any device and after the menu's tab is closed.
export default function OrderPage({ id }) {
  const strings = STRINGS[getLocaleCookie() === "bg" ? "bg" : "en"];
  const { order, problem } = useOrderStatus(ORDERING_API_BASE ? id : null);
  const text = strings.tracking;
  const title = order ? `${strings.status[statusKey(order)][0]} – ${order.menu_name}` : text.label;

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <main className="tmm-order-page">
      <div className="tmm-order-sheet">
        <div className="tmm-order-head">
          <h1>{order ? order.menu_name : text.label}</h1>
        </div>
        <div className="tmm-order-body">
          {order ? (
            <OrderStatus strings={strings} order={order} />
          ) : (
            <p role="status">
              {problem === "order_not_found" || !ORDERING_API_BASE ? text.missing : problem ? text.offline : text.loading}
            </p>
          )}
        </div>
        {order ? (
          <div className="tmm-order-foot">
            <Total strings={strings} cents={order.total_cents} />
            {order.menu ? (
              <a className="tmm-order-main" href={`/${encodeURIComponent(order.menu)}`}>
                {text.menu}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </main>
  );
}
