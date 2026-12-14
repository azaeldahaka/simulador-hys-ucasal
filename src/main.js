/**
 * Entry Point de Simulador Final HyS (UCASAL)
 */
import { initApp } from "./app.js";

document.addEventListener("DOMContentLoaded", () => {
  initApp();

  if ("serviceWorker" in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!refreshing) {
        refreshing = true;
        window.location.reload();
      }
    });

    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js")
        .then((reg) => reg.update())
        .catch((err) => console.warn("[PWA] Service Worker no registrado:", err));
    });
  }
});
