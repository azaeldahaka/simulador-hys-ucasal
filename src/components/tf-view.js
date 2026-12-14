/**
 * Vista: Verdadero / Falso Capcioso Nivel Final con Radar Cazabobos.
 */
import { appState } from "../core/state.js";
import { scrollPageTop } from "../core/dom.js";
import { TF_QUESTIONS } from "../data/questions-tf.js";
import { shuffleArray, renderCardMetaBadges, renderFilterHeader } from "./quiz-renderer.js";

let unitFilter = "ALL";
let radarFilter = "ALL";
let deck = shuffleArray(TF_QUESTIONS);
let currentIdx = 0;
let selectedAnswer = null; // null | true | false

function rebuildDeck() {
  const filtered = TF_QUESTIONS.filter((q) => {
    if (unitFilter !== "ALL" && q.unidad !== unitFilter) return false;
    if (radarFilter !== "ALL" && q.radar !== radarFilter) return false;
    return true;
  });
  deck = shuffleArray(filtered);
  currentIdx = 0;
  selectedAnswer = null;
}

export function renderTfView(container) {
  const item = deck[currentIdx];

  container.innerHTML = `
    <section class="view-wrapper animate-fade-in">
      <div class="view-header">
        <div>
          <h2 class="view-title">Verdadero / Falso Capcioso (Nivel Final)</h2>
          <p class="view-lead">Frases con trampas literales de finales UCASAL. Elegí rápido y revisá en el Radar Cazabobos qué palabra cambia el sentido.</p>
        </div>
        <button class="btn btn-secondary" id="btn-tf-shuffle">🔀 Mezclar Mazo (${deck.length})</button>
      </div>

      ${renderFilterHeader({ unitFilter, radarFilter })}

      ${!item ? `
        <article class="quiz-card">
          <p class="view-lead">No hay afirmaciones en ese cruce de unidad y prioridad. Probá ampliando el filtro.</p>
        </article>
      ` : `
        <article class="quiz-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:12.5px;color:var(--text-muted)">
            <span>Afirmación <strong>${currentIdx + 1}</strong> de <strong>${deck.length}</strong></span>
            <span>Atajos PC: V / F · Siguiente: →</span>
          </div>

          ${renderCardMetaBadges(item)}

          <p class="law-title" style="font-size:17px;line-height:1.5;margin-bottom:18px">${item.statementHtml}</p>

          <div class="options-grid">
            ${[
              { val: true, label: "Verdadero", kbd: "V" },
              { val: false, label: "Falso", kbd: "F" }
            ].map((opt) => {
              let cls = "";
              if (selectedAnswer !== null) {
                if (opt.val === item.answer) cls = "correct";
                else if (selectedAnswer === opt.val) cls = "wrong";
              }
              return `
                <button class="choice-option ${cls}" data-tf-val="${opt.val}" ${selectedAnswer !== null ? "disabled" : ""}>
                  <span class="badge badge-norma">${opt.kbd}</span>
                  <span style="flex:1;font-weight:700;font-size:15px">${opt.label}</span>
                </button>
              `;
            }).join("")}
          </div>

          ${selectedAnswer !== null ? `
            <div class="trap-box" style="margin-top:16px">
              <strong>${selectedAnswer === item.answer ? "✅ ¡Correcto!" : "❌ Caíste en la trampa."} — Radar Cazabobos:</strong><br/>
              ${item.radarTrap}
            </div>
          ` : ""}

          <div class="drill-actions-bar" style="justify-content:space-between">
            <button class="btn btn-secondary" id="btn-tf-prev" ${currentIdx === 0 ? "disabled" : ""}>← Anterior</button>
            <button class="btn btn-primary" id="btn-tf-next" ${currentIdx >= deck.length - 1 ? "disabled" : ""}>Siguiente →</button>
          </div>
        </article>
      `}
    </section>
  `;

  container.querySelectorAll("[data-qradar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      radarFilter = btn.dataset.qradar;
      rebuildDeck();
      renderTfView(container);
    });
  });

  container.querySelectorAll("[data-qunit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      unitFilter = btn.dataset.qunit;
      rebuildDeck();
      renderTfView(container);
    });
  });

  const btnShuffle = container.querySelector("#btn-tf-shuffle");
  if (btnShuffle) {
    btnShuffle.addEventListener("click", () => {
      rebuildDeck();
      renderTfView(container);
    });
  }

  container.querySelectorAll("[data-tf-val]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (selectedAnswer !== null || !item) return;
      selectedAnswer = btn.dataset.tfVal === "true";
      appState.recordAttempt("tf", selectedAnswer === item.answer);
      renderTfView(container);
    });
  });

  const btnPrev = container.querySelector("#btn-tf-prev");
  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      if (currentIdx > 0) {
        currentIdx -= 1;
        selectedAnswer = null;
        renderTfView(container);
        scrollPageTop();
      }
    });
  }

  const btnNext = container.querySelector("#btn-tf-next");
  if (btnNext) {
    btnNext.addEventListener("click", () => {
      if (currentIdx < deck.length - 1) {
        currentIdx += 1;
        selectedAnswer = null;
        renderTfView(container);
        scrollPageTop();
      }
    });
  }
}

export function handleTfShortcut(key, container) {
  const item = deck[currentIdx];
  if (!item) return;
  const k = key.toLowerCase();
  if (selectedAnswer === null && (k === "v" || k === "1")) {
    selectedAnswer = true;
    appState.recordAttempt("tf", item.answer === true);
    renderTfView(container);
  } else if (selectedAnswer === null && (k === "f" || k === "2")) {
    selectedAnswer = false;
    appState.recordAttempt("tf", item.answer === false);
    renderTfView(container);
  } else if ((key === "ArrowRight" || key === "Enter") && currentIdx < deck.length - 1) {
    currentIdx += 1;
    selectedAnswer = null;
    renderTfView(container);
    scrollPageTop();
  } else if (key === "ArrowLeft" && currentIdx > 0) {
    currentIdx -= 1;
    selectedAnswer = null;
    renderTfView(container);
    scrollPageTop();
  }
}
