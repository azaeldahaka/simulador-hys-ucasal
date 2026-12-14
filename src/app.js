/**
 * Orquestador principal de vistas, modal de estadísticas/ajustes y atajos de teclado.
 */
import { appState } from "./core/state.js";
import { scrollPageTop } from "./core/dom.js";
import { renderNavbar } from "./components/navbar.js";
import { renderExamView } from "./components/exam-view.js";
import { renderTfView, handleTfShortcut } from "./components/tf-view.js";
import { renderDefinitionsView, handleDefShortcut } from "./components/definitions-view.js";
import { renderDrillsView } from "./components/drills-view.js";
import { renderRadarView } from "./components/radar-view.js";

const VIEW_RENDERERS = {
  exam: renderExamView,
  tf: renderTfView,
  definitions: renderDefinitionsView,
  drills: renderDrillsView,
  radar: renderRadarView
};

function renderActiveView() {
  const mainEl = document.getElementById("app-content");
  if (!mainEl) return;
  const renderer = VIEW_RENDERERS[appState.currentMode] || renderExamView;
  renderer(mainEl);
}

function renderSettingsModal(modalContainer) {
  const stats = appState.stats;
  const settings = appState.settings;
  const tfPct = stats.tfAnswered ? Math.round((stats.tfCorrect / stats.tfAnswered) * 100) : 0;
  const defPct = stats.defAnswered ? Math.round((stats.defCorrect / stats.defAnswered) * 100) : 0;

  modalContainer.innerHTML = `
    <div class="modal-backdrop" id="settings-backdrop">
      <div class="modal-card animate-fade-in" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h2 class="modal-title">Configuración y Avance</h2>
          <button class="icon-btn" id="btn-close-modal" aria-label="Cerrar">✕</button>
        </div>

        <div class="stats-grid">
          <div class="stat-box">
            <div class="stat-val">${stats.examHistory?.length || 0}</div>
            <div class="stat-lbl">Simulacros rendidos</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${stats.drillsSolved}</div>
            <div class="stat-lbl">Cuadros resueltos</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${tfPct}%</div>
            <div class="stat-lbl">Acierto V/F (${stats.tfCorrect}/${stats.tfAnswered})</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${defPct}%</div>
            <div class="stat-lbl">Definiciones (${stats.defCorrect}/${stats.defAnswered})</div>
          </div>
        </div>

        <div style="margin-bottom:16px">
          <label for="select-exam-duration" style="display:block;font-size:13px;font-weight:600;margin-bottom:6px">
            Duración del Simulacro de Examen (minutos)
          </label>
          <select id="select-exam-duration" class="select-input">
            <option value="60" ${settings.examDurationMinutes === 60 ? "selected" : ""}>60 minutos (intensivo)</option>
            <option value="90" ${settings.examDurationMinutes === 90 ? "selected" : ""}>90 minutos (estándar final)</option>
            <option value="120" ${settings.examDurationMinutes === 120 ? "selected" : ""}>120 minutos (extendido)</option>
          </select>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px">
          <button class="btn btn-secondary" id="btn-purge-cache">🔄 Limpiar Caché PWA y Recargar</button>
          <button class="btn btn-danger" id="btn-reset-stats">🗑️ Reiniciar Estadísticas Locales</button>
        </div>
      </div>
    </div>
  `;

  const close = () => {
    modalContainer.innerHTML = "";
  };

  modalContainer.querySelector("#btn-close-modal").addEventListener("click", close);
  modalContainer.querySelector("#settings-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "settings-backdrop") close();
  });

  modalContainer.querySelector("#select-exam-duration").addEventListener("change", (e) => {
    appState.updateSettings({ examDurationMinutes: Number(e.target.value) });
  });

  modalContainer.querySelector("#btn-reset-stats").addEventListener("click", () => {
    appState.resetAllStats();
    renderSettingsModal(modalContainer);
  });

  modalContainer.querySelector("#btn-purge-cache").addEventListener("click", async () => {
    if ("caches" in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
    if ("serviceWorker" in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
    }
    window.location.reload();
  });
}

function bindGlobalShortcuts() {
  const modeByDigit = {
    "1": "exam",
    "2": "tf",
    "3": "definitions",
    "4": "drills",
    "5": "radar"
  };

  window.addEventListener("keydown", (e) => {
    if (e.altKey && modeByDigit[e.key]) {
      e.preventDefault();
      appState.setMode(modeByDigit[e.key]);
      return;
    }
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    const mainEl = document.getElementById("app-content");
    if (!mainEl) return;
    if (appState.currentMode === "tf") handleTfShortcut(e.key, mainEl);
    else if (appState.currentMode === "definitions") handleDefShortcut(e.key, mainEl);
  });
}

export function initApp() {
  const navContainer = document.getElementById("nav-container");
  const modalContainer = document.getElementById("modal-container");

  renderNavbar(navContainer);
  renderActiveView();

  appState.subscribe((event) => {
    if (event === "mode-change" || event === "settings-change") {
      renderNavbar(navContainer);
      renderActiveView();
      if (event === "mode-change") scrollPageTop();
    }
  });

  window.addEventListener("open-settings-modal", () => {
    renderSettingsModal(modalContainer);
  });

  bindGlobalShortcuts();
}
