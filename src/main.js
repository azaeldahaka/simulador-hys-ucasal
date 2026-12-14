/**
 * Entry Point de Simulador Final HyS (UCASAL)
 * Con auto-actualización agresiva de Service Worker (sin intervención manual).
 */
import { initApp } from "./app.js";

document.addEventListener("DOMContentLoaded", () => {
  initApp();

  if ("serviceWorker" in navigator) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let refreshing = false;

    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController && !refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });

    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js", { updateViaCache: "none" })
        .then((reg) => {
          reg.update().catch(() => {});

          document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "visible") {
              reg.update().catch(() => {});
            }
          });

          setInterval(() => {
            reg.update().catch(() => {});
          }, 180000);
        })
        .catch((err) => console.warn("[PWA] Service Worker no registrado:", err));
    });
  }
});
