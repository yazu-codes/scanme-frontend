import React, { createContext, useContext, useMemo } from "react";
import { getLocaleCookie } from "../cookieUtils";
import STRINGS from "./strings";
import useOrdering from "./useOrdering";

// One cart for the whole menu: the +/− on the dishes (AddToOrder, inside the
// themes) and the order button with its sheet (OrderWidget) share it.
//
// DishContext is apart from the rest so that dishes only render again when the
// cart changes, not each time the order's status is checked.
const OrderingContext = createContext(null);
const DishContext = createContext(null);

// enabled: the place takes orders. Always rendered, also without orders, so
// that the theme inside never has to start over.
export function OrderingProvider({ enabled, urlname, categories, itemsByCategory, categoryOrder, children }) {
  const strings = STRINGS[getLocaleCookie() === "bg" ? "bg" : "en"];
  const ordering = useOrdering({ enabled, urlname, categories, itemsByCategory, categoryOrder });
  const { quantities, change } = ordering;
  const dishes = useMemo(
    () => (enabled ? { quantities, change, strings } : null),
    [enabled, quantities, change, strings]
  );
  return (
    <OrderingContext.Provider value={ordering}>
      <DishContext.Provider value={dishes}>{children}</DishContext.Provider>
    </OrderingContext.Provider>
  );
}

export const useSharedOrdering = () => useContext(OrderingContext);
export const useDishOrdering = () => useContext(DishContext);
