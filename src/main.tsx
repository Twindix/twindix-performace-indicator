import "./index.css";

import { StrictMode } from "react";

import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";

import { appConstants } from "./constants/app";
import { App } from "./app";

// autoUpdate reloads the page once a new deploy is installed. The browser only looks for one on
// page load, so open tabs also check every so often and whenever they come back into view.
registerSW({
    onRegisteredSW(_url, registration) {
        if (!registration) return;
        const check = () => { if (navigator.onLine) registration.update(); };
        setInterval(check, appConstants.updateCheckMs);
        document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
    },
    onOfflineReady() {
        console.log("[Twindix] App ready to work offline");
    },
});

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
