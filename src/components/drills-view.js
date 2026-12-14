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
          <h2 class="view-title">Entrenador de Cuadros y Esquemas</h2>
          <p class="view-lead">Elegí el tema práctico, completá los valores y corregite paso a paso.</p>
        </div>
      </div>

      <div class="ecom-toolbar">
        <select id="select-drill-topic" class="select-input" aria-label="Elegir tema de práctica" style="min-height:42px;font-size:14px;flex:1;min-width:0">
          ${TOPICS.map((t) => `<option value="${t.id}" ${activeTopic === t.id ? "selected" : ""}>${t.label}</option>`).join("")}
        </select>
        <button type="button" class="btn btn-secondary btn-compact" id="btn-next-drill-top">🔄 Nuevo</button>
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

  const selTopic = container.querySelector("#select-drill-topic");
  if (selTopic) {
    selTopic.addEventListener("change", (e) => {
      activeTopic = e.target.value;
      currentProblem = GENERATOR_BY_TOPIC[activeTopic]();
      currentAnswer = createEmptyAnswerState();
      currentEval = null;
      renderDrillsView(container);
      scrollPageTop();
    });
  }

  const btnNextTop = container.querySelector("#btn-next-drill-top");
  if (btnNextTop) {
    btnNextTop.addEventListener("click", () => {
      currentProblem = GENERATOR_BY_TOPIC[activeTopic]();
      currentAnswer = createEmptyAnswerState();
      currentEval = null;
      renderDrillsView(container);
      scrollPageTop();
    });
  }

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
