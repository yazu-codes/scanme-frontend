// The order's own page, in a new tab.
//
// Browsers only let a page open a tab right when something is tapped, and the
// order's link is known a moment later. So the tab opens empty with the tap and
// goes to the link once the order is in.
export function openOrderTab(text) {
  let tab = null;
  try {
    tab = window.open("", "_blank");
    // Browsers inside other apps can hand back this very page.
    if (tab === window) tab = null;
    if (tab) {
      const { document: page } = tab;
      page.title = text;
      page.body.textContent = text;
      page.body.style.cssText = "margin:40vh 1rem 0;text-align:center;font:1.1rem system-ui,sans-serif";
    }
  } catch {
    // Not allowed here: the guest gets a button to the link instead.
  }
  const usable = () => Boolean(tab) && !tab.closed;
  return {
    show(id) {
      if (usable()) tab.location.replace(orderPath(id));
    },
    close() {
      if (usable()) tab.close();
    },
  };
}

export const orderPath = (id) => `/order/${encodeURIComponent(id)}`;
