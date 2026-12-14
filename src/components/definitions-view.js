/**
 * Vista: Selección de Definición Correcta Anti-Obvia + Leyes y Artículos.
 */
import { appState } from "../core/state.js";
import { scrollPageTop } from "../core/dom.js";
import { DEFINITION_QUESTIONS } from "../data/questions-definitions.js";
import {
  shuffleArray,
  prepareShuffledDefinition,
  renderCardMetaBadges,
  renderFilterHeader
} from "./quiz-renderer.js";

let unitFilter = "ALL";
let radarFilter = "ALL";
let deck = shuffleArray(DEFINITION_QUESTIONS).map(prepareShuffledDefinition);
let currentIdx = 0;
let selectedOptIdx = null;

function rebuildDeck() {
  const filtered = DEFINITION_QUESTIONS.filter((q) => {
    if (unitFilter !== "ALL" && q.unidad !== unitFilter) return false;
    if (radarFilter !== "ALL" && q.radar !== radarFilter) return false;
    return true;
  });
  deck = shuffleArray(filtered).map(prepareShuffledDefinition);
  currentIdx = 0;
  selectedOptIdx = null;
}

export function renderDefinitionsView(container) {
  const item = deck[currentIdx];
  const letters = ["A", "B", "C", "D"];

  container.innerHTML = `
    <section class="view-wrapper animate-fade-in">
      <div class="view-header">
        <div>
          <h2 class="view-title">Definición Correcta, Leyes y Artículos</h2>
          <p class="view-lead">Elegí la definición exacta entre 4 opciones muy parecidas (barajadas en cada ronda) para fijar verbos legales, decretos y fórmulas.</p>
        </div>
        <button class="btn btn-secondary" id="btn-def-shuffle">🔀 Mezclar Mazo (${deck.length})</button>
      </div>

      ${renderFilterHeader({ unitFilter, radarFilter })}

      ${!item ? `
        <article class="quiz-card">
          <p class="view-lead">No hay definiciones en ese filtro. Probá seleccionar Todas las Unidades.</p>
        </article>
      ` : `
        <article class="quiz-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:12.5px;color:var(--text-muted)">
            <span>Consigna <strong>${currentIdx + 1}</strong> de <strong>${deck.length}</strong></span>
            <span>Atajos PC: 1–4 · Siguiente: →</span>
          </div>

          ${renderCardMetaBadges(item)}

          <p class="law-title" style="font-size:16.5px;line-height:1.5;margin-bottom:16px">${item.promptHtml}</p>

          <div class="options-grid" style="grid-template-columns:1fr">
            ${item.shuffledOptions.map((optText, idx) => {
              let cls = "";
              if (selectedOptIdx !== null) {
                if (idx === item.shuffledCorrectIndex) cls = "correct";
                else if (selectedOptIdx === idx) cls = "wrong";
              }
              return `
                <button class="choice-option ${cls}" data-def-idx="${idx}" ${selectedOptIdx !== null ? "disabled" : ""}>
                  <span class="badge badge-norma">${letters[idx]}</span>
                  <span style="flex:1">${optText}</span>
                </button>
              `;
            }).join("")}
          </div>

          ${selectedOptIdx !== null ? `
            <div class="steps-box" style="margin-top:16px">
              <div class="steps-head">
                <span>${selectedOptIdx === item.shuffledCorrectIndex ? "✅ ¡Definición exacta!" : "❌ Opción incorrecta"}</span>
              </div>
              <div class="steps-body">
                <p>${item.explanation}</p>
              </div>
            </div>
          ` : ""}

          <div class="drill-actions-bar" style="justify-content:space-between">
            <button class="btn btn-secondary" id="btn-def-prev" ${currentIdx === 0 ? "disabled" : ""}>← Anterior</button>
            <button class="btn btn-primary" id="btn-def-next" ${currentIdx >= deck.length - 1 ? "disabled" : ""}>Siguiente →</button>
          </div>
        </article>
      `}
    </section>
  `;

  container.querySelectorAll("[data-qradar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      radarFilter = btn.dataset.qradar;
      rebuildDeck();
      renderDefinitionsView(container);
    });
  });

  container.querySelectorAll("[data-qunit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      unitFilter = btn.dataset.qunit;
      rebuildDeck();
      renderDefinitionsView(container);
    });
  });

  const btnShuffle = container.querySelector("#btn-def-shuffle");
  if (btnShuffle) {
    btnShuffle.addEventListener("click", () => {
      rebuildDeck();
      renderDefinitionsView(container);
    });
  }

  container.querySelectorAll("[data-def-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (selectedOptIdx !== null || !item) return;
      selectedOptIdx = Number(btn.dataset.defIdx);
      appState.recordAttempt("def", selectedOptIdx === item.shuffledCorrectIndex);
      renderDefinitionsView(container);
    });
  });

  const btnPrev = container.querySelector("#btn-def-prev");
  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      if (currentIdx > 0) {
        currentIdx -= 1;
        selectedOptIdx = null;
        renderDefinitionsView(container);
        scrollPageTop();
      }
    });
  }

  const btnNext = container.querySelector("#btn-def-next");
  if (btnNext) {
    btnNext.addEventListener("click", () => {
      if (currentIdx < deck.length - 1) {
        currentIdx += 1;
        selectedOptIdx = null;
        renderDefinitionsView(container);
        scrollPageTop();
      }
    });
  }
}

export function handleDefShortcut(key, container) {
  const item = deck[currentIdx];
  if (!item) return;
  const idx = ["1", "2", "3", "4"].indexOf(key);
  if (selectedOptIdx === null && idx !== -1 && idx < item.shuffledOptions.length) {
    selectedOptIdx = idx;
    appState.recordAttempt("def", selectedOptIdx === item.shuffledCorrectIndex);
    renderDefinitionsView(container);
  } else if ((key === "ArrowRight" || key === "Enter") && currentIdx < deck.length - 1) {
    currentIdx += 1;
    selectedOptIdx = null;
    renderDefinitionsView(container);
    scrollPageTop();
  } else if (key === "ArrowLeft" && currentIdx > 0) {
    currentIdx -= 1;
    selectedOptIdx = null;
    renderDefinitionsView(container);
    scrollPageTop();
  }
}
