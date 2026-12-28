// Pure helpers for ordering. Money is always in whole cents.

export function toCents(price) {
  const cents = Math.round(Number(price) * 100);
  return Number.isFinite(cents) ? cents : 0;
}

export function formatCents(cents) {
  return `${(cents / 100).toFixed(2)}\u00a0€`; // never wraps before the €
}

// Only dishes with an id and a real price can be ordered; the service refuses
// the rest.
export function canOrder(item) {
  return Boolean(item && item.id) && toCents(item.price) > 0;
}

// Category labels from the menu's category_order: a JSON list of names or of
// { label, children } trees.
function orderedLabels(categoryOrder) {
  let tree = categoryOrder;
  try {
    if (typeof tree === "string") tree = JSON.parse(tree);
  } catch {
    return [];
  }
  const labels = [];
  const walk = (nodes) => {
    if (!Array.isArray(nodes)) return;
    for (const node of nodes) {
      if (typeof node === "string") labels.push(node.trim());
      else if (node && typeof node === "object") {
        labels.push(String(node.label || node.name || "").trim());
        walk(node.children);
      }
    }
  };
  walk(tree);
  return labels;
}

// The orderable dishes as [{ category, items }], in the owner's category order.
// Categories the owner's list doesn't name (for example on a translated menu)
// keep the order they came in, after the others.
export function orderableGroups(categories, itemsByCategory, categoryOrder) {
  const labels = orderedLabels(categoryOrder);
  const rank = (category) => {
    const i = labels.indexOf(String(category).trim());
    return i < 0 ? labels.length : i;
  };
  return [...(categories || [])]
    .sort((a, b) => rank(a) - rank(b))
    .map((category) => ({ category, items: (itemsByCategory[category] || []).filter(canOrder) }))
    .filter((group) => group.items.length > 0);
}

// quantities: { [item id]: number } -> the cart's lines, without dishes that
// have left the menu.
export function cartLines(quantities, groups) {
  const lines = [];
  for (const { items } of groups) {
    for (const item of items) {
      const quantity = quantities[item.id];
      if (quantity > 0) lines.push({ item, quantity, cents: toCents(item.price) * quantity });
    }
  }
  return lines;
}

export function sumLines(lines) {
  return {
    count: lines.reduce((n, line) => n + line.quantity, 0),
    cents: lines.reduce((n, line) => n + line.cents, 0),
  };
}

export function matchesSearch(item, query) {
  const q = query.trim().toLowerCase();
  return !q || `${item.name} ${item.description || ""}`.toLowerCase().includes(q);
}
