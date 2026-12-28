import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import './tailwind.css';
import { isIos } from "./DigitalMenu/core/ordering/locate";

// iPhones zoom in on a field when it is tapped, and stay zoomed in. This stops
// that; pinching still works there. On other phones it would block pinching.
if (isIos(window.navigator)) {
  const viewport = document.querySelector('meta[name="viewport"]');
  if (viewport) viewport.content += ", maximum-scale=1";
}

// "/" shows the landing page from public/index.html; every other path starts the React app.
if (!window.__TMM_LANDING__) {
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}