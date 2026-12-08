// For themes that draw their sections straight from config.category_order
// (luxury, modern): while the docked AI chat filters the menu, keep only the
// sections that still have dishes, or sub-sections with dishes, so no empty
// headings are left. Nodes are labels or { label, children }.
export default function pruneTree(nodes, itemsByCategory) {
  const label = (n) => (n && n.label !== undefined ? n.label : n);
  return (nodes || [])
    .map((n) => (n && Array.isArray(n.children) ? { ...n, children: pruneTree(n.children, itemsByCategory) } : n))
    .filter((n) => ((itemsByCategory || {})[label(n)] || []).length > 0 || (n && n.children && n.children.length > 0));
}
