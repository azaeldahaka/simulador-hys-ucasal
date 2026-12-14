/**
 * Vista: Entrenador Infinito de Cuadros Numéricos, Matrices P×G y SVG 3F+N (Fase 2).
 */
import { appState } from "../core/state.js";
import { scrollPageTop } from "../core/dom.js";
import { GENERATOR_BY_TOPIC } from "../data/generators.js";
import {
  createEmptyAnswerState,
  evaluateProblem,
  renderProblemBodyHtml,
  bindProblemInputs
} from "./drill-renderer.js";

const TOPICS = [
  { id: "te", label: "👥 TE (1338/96)" },
  { id: "matriz", label: "📊 Matriz P×G + Paso C" },
  { id: "iluminacion", label: "💡 Iluminación (84/12)" },
  { id: "ruido", label: "🔊 Ruido / Dosis" },
  { id: "electrico", label: "⚡ Tablero 3F+N (SVG)" },
  { id: "incendio", label: "🔥 Incendio / Evac." },
  { id: "vent_tgbh", label: "🌡️ Ventilación / TGBH" }
];

let activeTopic = "te";
let currentProblem = null;
let currentAnswer = createEmptyAnswerState();
let currentEval = null;

function ensureProblem() {
  if (!currentProblem || currentProblem.topicKey !== activeTopic) {
    currentProblem = GENERATOR_BY_TOPIC[activeTopic]();
    currentAnswer = createEmptyAnswerState();
    currentEval = null;
  }
}

export function renderDrillsView(container) {
  ensureProblem();

  container.innerHTML = `
    <section class="view-wrapper animate-fade-in">
      <div class="view-header">
        <div>
          <h2 class="view-title">Entrenador de Cuadros, Soluciones y Esquemas</h2>
          <p class="view-lead">Cada clic en <strong>Nuevo ejercicio</strong> genera datos nuevos. Practicá cuadros numéricos, jerarquía de soluciones y tableros 3F+N.</p>
        </div>
      </div>

      <div class="filter-bar">
        ${TOPICS.map((t) => `
          <button class="chip ${activeTopic === t.id ? "active" : ""}" data-topic="${t.id}">
            ${t.label}
          </button>
        `).join("")}
      </div>

      <div id="drill-card-slot">
        ${renderProblemBodyHtml(currentProblem, currentAnswer, currentEval, { showHintTable: true })}
      </div>

      <div class="drill-actions-bar">
        <button class="btn btn-primary" id="btn-grade-drill" ${currentEval ? "disabled" : ""}>
          ✅ Corregir Cuadro
        </button>
        <button class="btn btn-secondary" id="btn-next-drill">
          🔄 Nuevo Ejercicio
        </button>
      </div>
    </section>
  `;

  container.querySelectorAll("[data-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTopic = btn.dataset.topic;
      currentProblem = GENERATOR_BY_TOPIC[activeTopic]();
      currentAnswer = createEmptyAnswerState();
      currentEval = null;
      renderDrillsView(container);
    });
  });

  const slot = container.querySelector("#drill-card-slot");
  if (slot && !currentEval) {
    bindProblemInputs(slot, currentAnswer);
  }

  const btnGrade = container.querySelector("#btn-grade-drill");
  if (btnGrade) {
    btnGrade.addEventListener("click", () => {
      currentEval = evaluateProblem(currentProblem, currentAnswer);
      appState.recordAttempt("drill", currentEval.allCorrect);
      renderDrillsView(container);
    });
  }

  const btnNext = container.querySelector("#btn-next-drill");
  if (btnNext) {
    btnNext.addEventListener("click", () => {
      currentProblem = GENERATOR_BY_TOPIC[activeTopic]();
      currentAnswer = createEmptyAnswerState();
      currentEval = null;
      renderDrillsView(container);
      scrollPageTop();
    });
  }
}
