import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./a11y.js";
import { ProgressProvider } from "./progress.jsx";
import "./styles/tokens.css";
import "./styles/app.css";
import "./styles/identity.css";
import "./styles/learn.css";
import "./styles/cards.css";
import "./styles/route.css";
import "./styles/mobile.css";
import "./styles/flight.css";
import "./styles/trivia.css";
import "./styles/polish.css";
import { refreshSyncConfig } from "./sync/config.js";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ProgressProvider>
      <App />
    </ProgressProvider>
  </React.StrictMode>
);

// Sincronización: si GitHub Pages publica una configuración nueva (o este
// dispositivo aún no tenía), se guarda y se recarga UNA vez para aplicarla.
setTimeout(() => {
  refreshSyncConfig().then((changed) => {
    if (!changed) return;
    try {
      if (sessionStorage.getItem("sync-config-reloaded")) return;
      sessionStorage.setItem("sync-config-reloaded", "1");
    } catch {
      return;
    }
    location.reload();
  });
}, 1500);
