/**
 * Barra de Navegación Adaptativa (Bottom Bar Mobile-First + Tabs Desktop).
 */
import { appState } from "../core/state.js";

const TABS = [
  { id: "exam", icon: "📝", label: "Simulacro", shortLabel: "Simulacro", kbd: "1" },
  { id: "tf", icon: "⚡", label: "V/F Capcioso", shortLabel: "V / F", kbd: "2" },
  { id: "definitions", icon: "⚖️", label: "Definiciones", shortLabel: "Definiciones", kbd: "3" },
  { id: "drills", icon: "🧮", label: "Cuadros", shortLabel: "Cuadros", kbd: "4" },
  { id: "radar", icon: "📖", label: "Apuntes", shortLabel: "Apuntes", kbd: "5" }
];

export function renderNavbar(container) {
  const isFull = appState.settings.programScope === "FULL_U1_U7";
  const scopeLabel = isFull ? "U1–U7 Completo" : "Modelo 2026";

  container.innerHTML = `
    <header class="app-header">
      <div class="header-inner">
        <div class="header-brand">
          <div class="brand-badge">HyS</div>
          <div class="brand-text">
            <h1 class="brand-title">Simulador Final HyS</h1>
            <p class="brand-subtitle">UCASAL • Ley 19.587 / 24.557 • Corte 60/100</p>
          </div>
        </div>

        <nav class="desktop-nav-tabs" aria-label="Navegación Principal">
          ${TABS.map((t) => `
            <button
              class="desktop-tab-btn ${appState.currentMode === t.id ? "active" : ""}"
              data-mode="${t.id}"
              title="Atajo: Alt + ${t.kbd}"
            >
              <span>${t.icon}</span>
              <span>${t.label}</span>
              <span class="desktop-kbd">${t.kbd}</span>
            </button>
          `).join("")}
        </nav>

        <div class="header-actions">
          <button
            id="btn-toggle-scope"
            class="scope-pill ${isFull ? "is-full" : ""}"
            title="Cambiar entre estructura Modelo 2026 y Programa Completo U1–U7"
          >
            <span>${isFull ? "📚" : "🎯"}</span>
            <span>${scopeLabel}</span>
          </button>
          <button id="btn-settings" class="icon-btn" title="Estadísticas, Timer y Caché" aria-label="Configuración">
            ⚙️
          </button>
        </div>
      </div>
    </header>

    <nav class="bottom-nav" aria-label="Navegación Móvil">
      ${TABS.map((t) => `
        <button class="nav-item ${appState.currentMode === t.id ? "active" : ""}" data-mode="${t.id}">
          <span class="nav-icon">${t.icon}</span>
          <span class="nav-label">${t.shortLabel}</span>
        </button>
      `).join("")}
    </nav>
  `;

  container.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.setMode(btn.dataset.mode);
    });
  });

  const btnScope = container.querySelector("#btn-toggle-scope");
  if (btnScope) {
    btnScope.addEventListener("click", () => {
      const next = isFull ? "MODELO_2026" : "FULL_U1_U7";
      appState.updateSettings({ programScope: next });
    });
  }

  const btnSettings = container.querySelector("#btn-settings");
  if (btnSettings) {
    btnSettings.addEventListener("click", () => {
      window.dispatchEvent(new CustomEvent("open-settings-modal"));
    });
  }
}
