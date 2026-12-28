import React, { useState, useEffect } from 'react';
import {
  useNavigate,
  BrowserRouter,
  Routes,
  Route,
  useParams,
  useLocation,
} from "react-router-dom";
import DigitalMenu from "./DigitalMenu/";
import ReviewsPage from "./ReviewsPage";
import OrderPage from "./DigitalMenu/core/ordering/OrderPage";
// import LandingPage from "./LandingPage.world";
import { AnalyticsProvider, useAnalytics } from "./DigitalMenu/core/Analytics";

const ANALYTICS_CLIENT_ID = "00000000-0000-4000-8000-000000000001";

/**
 * Routes that only exist to redirect somewhere else. They report their own
 * entry event, so the automatic page view is suppressed for them — otherwise
 * every QR scan would count as two views.
 */
const REDIRECT_ONLY = [/^\/qr\//, /^\/c\//];

/**
 * An order's address is what lets a guest see their order, so it must not be
 * sent to analytics.
 */
const PRIVATE = [/^\/order\//];

/**
 * Where a direct visit came from. Captured once, when the page first loads:
 * "direct" means the visitor did not arrive via a QR scan (/qr/...) or a
 * code (/c/...), so the menu was opened from a link, a bookmark, a typed
 * address, a search result or an NFC chip that holds the plain menu address.
 *
 * Only the referrer's origin is kept (e.g. "https://www.instagram.com"), never
 * the full address; "direct" when the browser sends no referrer.
 */
const ENTRY_PATH = typeof window !== "undefined" ? window.location.pathname : "";
const ENTRY_KIND = /^\/qr\//.test(ENTRY_PATH) ? "qr" : /^\/c\//.test(ENTRY_PATH) ? "code" : "direct";
const ENTRY_ORIGIN = (() => {
  try {
    const ref = typeof document !== "undefined" ? document.referrer : "";
    if (!ref) return "direct";
    const u = new URL(ref);
    // Android apps send referrers like "android-app://com.instagram.android",
    // which have no web origin (URL.origin is "null"); keep scheme + app id.
    return u.origin !== "null" ? u.origin : `${u.protocol}//${u.host}`;
  } catch {
    return "direct";
  }
})();
let entryViewSent = false;

/**
 * The item sent with each "view" event. The first view of every visit says
 * how the visit started:
 *   "/babuch|qr"                        QR scan (/qr/...)
 *   "/babuch|code"                      code scan (/c/...)
 *   "/babuch|https://www.instagram.com" direct, from another site
 *   "/babuch|direct"                    direct, no referrer
 * Later views in the same visit keep the plain path.
 */
function viewItem(path) {
  if (entryViewSent) return path;
  entryViewSent = true;
  return `${path}|${ENTRY_KIND === "direct" ? ENTRY_ORIGIN : ENTRY_KIND}`;
}

function MenuRoute() {
  const { urlname } = useParams();

  if (urlname === "contacts" || urlname === "contact" || urlname === "contact-us" || urlname === "contactus" || urlname === "contact-us.html" || urlname === "contactus.html" ||
    urlname === "about" || urlname === "about-us" || urlname === "aboutus" || urlname === "about-us.html" || urlname === "aboutus.html" ||
    urlname === "kontakti" || urlname === "kontakti.html" || urlname === "za-nas" || urlname === "za-nas.html"
  ) {
    window.location.href = "https://tapmy.menu";
    return null;
  }

  return <DigitalMenu urlname={urlname} theme="luxury" />;
}

function QrRoute() {
  const { urlname } = useParams();
  const navigate = useNavigate();
  const track = useAnalytics();

  useEffect(() => {
    // Recorded before the redirect, so the QR scan is not lost when the
    // URL is replaced.
    track("qr_scan", urlname);
    navigate(`/${urlname}`, { replace: true });
  }, [urlname, navigate, track]);

  return <DigitalMenu urlname={urlname} theme="luxury" />;
}

function CodeRoute({ review }) {
  const { code } = useParams();
  const [urlname, setUrlname] = useState(null);
  const navigate = useNavigate();
  const track = useAnalytics();

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        const response = await fetch(
          `https://${process.env.REACT_APP_API_BASE}/c/${code}`
        );
        const data = await response.json();
        if (cancelled) return;

        track(review ? "code_scan_review" : "code_scan", data.menuName);

        setUrlname(data.menuName);
        navigate(review ? `/${data.menuName}/reviews` : `/${data.menuName}`, {
          replace: true,
        });
      } catch {
        if (!cancelled) track("code_scan_failed", code);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [code, navigate, review, track]);

  if (urlname === null) return null;

  return <DigitalMenu code={code} urlname={urlname} theme="luxury" />;
}

function OrderRoute() {
  const { id } = useParams();
  return <OrderPage key={id} id={id} />;
}

function ReviewRoute() {
  const { urlname } = useParams();
  return <ReviewsPage urlname={urlname} />;
}

/**
 * Lives inside BrowserRouter so it can read the current location, and wraps
 * Routes so every route component can call useAnalytics().
 */
function TrackedRoutes() {
  const { pathname, search } = useLocation();
  const skipView = [...REDIRECT_ONLY, ...PRIVATE].some((re) => re.test(pathname));
  // "?preview=1": the menu is shown as a hover preview on tapmy.menu/clients.
  // Those aren't guest visits, so nothing is recorded in the client's analytics.
  const isPreview = new URLSearchParams(search).get("preview") === "1";

  return (
    <AnalyticsProvider
      clientId={ANALYTICS_CLIENT_ID}
      path={skipView ? null : pathname}
      disabled={isPreview}
      viewItem={viewItem}
    >
      <Routes>
        {/* <Route path="/" element={<LandingPage locale="en" />} /> */}
        <Route path="/qr/:urlname" element={<QrRoute />} />
        <Route path="/c/:code" element={<CodeRoute />} />
        <Route path="/c/:code/r" element={<CodeRoute review={true} />} />
        <Route path="/order/:id" element={<OrderRoute />} />
        <Route path="/:urlname" element={<MenuRoute />} />
        <Route path="/:urlname/reviews" element={<ReviewRoute />} />
      </Routes>
    </AnalyticsProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <TrackedRoutes />
    </BrowserRouter>
  );
}