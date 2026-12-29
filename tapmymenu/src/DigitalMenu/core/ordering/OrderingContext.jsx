import React, { createContext, useContext, useMemo } from "react";
import { getLocaleCookie } from "../cookieUtils";
import STRINGS from "./strings";
import useOrderHours from "./useOrderHours";
import useOrdering from "./useOrdering";

// One cart for the whole menu: the +/− on the dishes (AddToOrder, inside the
// themes) and the order button with its sheet (OrderWidget) share it.
//
// DishContext is apart from the rest so that dishes only render again when the
// cart changes, not each time the order's status is checked.
const OrderingContext = createContext(null);
const DishContext = createContext(null);

// enabled: the place takes orders, during the orderHours of its orderTypes.
// deliveryArea: { lat, lng, radius_km } of the place, or nothing.
// Always rendered, also without orders, so that the theme inside never has to
// start over.
export function OrderingProvider({
  enabled,
  orderTypes,
  orderHours,
  deliveryArea,
  urlname,
  categories,
  itemsByCategory,
  categoryOrder,
  children,
}) {
  const strings = STRINGS[getLocaleCookie() === "bg" ? "bg" : "en"];
  const ordering = useOrdering({ enabled, urlname, categories, itemsByCategory, categoryOrder });
  const { open, later } = useOrderHours(orderTypes, orderHours);
  const { quantities, change } = ordering;
  const canAdd = enabled && open.length > 0;
  const dishes = useMemo(
    () => (canAdd ? { quantities, change, strings } : null),
    [canAdd, quantities, change, strings]
  );
  return (
    <OrderingContext.Provider value={{ ...ordering, openTypes: open, laterTypes: later, deliveryArea, urlname }}>
      <DishContext.Provider value={dishes}>{children}</DishContext.Provider>
    </OrderingContext.Provider>
  );
}

export const useSharedOrdering = () => useContext(OrderingContext);
export const useDishOrdering = () => useContext(DishContext);
