/**
 * Vista: Generador y Simulacro Completo de Examen Final HyS (100 pts, corte 60/100).
 */
import { appState } from "../core/state.js";
import { ExamTimer } from "../core/timer.js";
import {
  buildFinalExamModel,
  createEmptyExamAnswers,
  gradeFinalExam
} from "../data/exam-builder.js";
import {
  renderProblemBodyHtml,
  bindProblemInputs
} from "./drill-renderer.js";
import { renderCardMetaBadges } from "./quiz-renderer.js";

let currentExam = null;
let currentAnswers = null;
let currentGrading = null;
let activePointIdx = 0;
let examTimer = null;
let timerText = "90:00";

function stopAndResetTimer(minutes) {
  if (examTimer) examTimer.stop();
  examTimer = new ExamTimer(
    minutes,
    (formatted) => {
      timerText = formatted;
      const el = document.getElementById("exam-timer-display");
      if (el) el.textContent = formatted;
    },
    () => {
      submitCurrentExam();
    }
  );
  timerText = examTimer.formatTime();
  examTimer.start();
}

function startNewExam() {
  currentExam = buildFinalExamModel(appState.settings.programScope);
  currentAnswers = createEmptyExamAnswers(currentExam);
  currentGrading = null;
  activePointIdx = 0;
  stopAndResetTimer(appState.settings.examDurationMinutes || 90);
}

function submitCurrentExam() {
  if (!currentExam || currentGrading) return;
  if (examTimer) examTimer.stop();
  currentGrading = gradeFinalExam(currentExam, currentAnswers);
  appState.recordExamResult({
    dateIso: new Date().toISOString(),
    scope: currentExam.scope,
    score: currentGrading.percentage,
    passed: currentGrading.passed
  });
  const mainEl = document.getElementById("app-content");
  if (mainEl && appState.currentMode === "exam") {
    renderExamView(mainEl);
  }
}

function hasUserTouchedPoint(pt, ans) {
  if (!ans) return false;
  if (pt.kind === "problem") {
    return (
      Object.values(ans.fields || {}).some((v) => String(v).trim() !== "") ||
      Object.values(ans.selects || {}).some((v) => v !== "") ||
      (ans.checklist || []).length > 0 ||
      (ans.matrix || []).some((m) => Object.values(m || {}).some((v) => v !== ""))
    );
  }
  if (pt.kind === "compound_legal") {
    return ans.defChoice !== null || hasUserTouchedPoint({ kind: "problem" }, ans.problem);
  }
  if (pt.kind === "def_pair") {
    return ans.some((v) => v !== null);
  }
  if (pt.kind === "compound_fire_tf") {
    return ans.tfChoices.some((v) => v !== null) || hasUserTouchedPoint({ kind: "problem" }, ans.problem);
  }
  return false;
}

function renderDefCard(defItem, selectedIdx, correctResult, dataAttrPrefix) {
  const letters = ["A", "B", "C", "D"];
  return `
    <article class="quiz-card">
      ${renderCardMetaBadges(defItem)}
      <p class="law-title" style="font-size:16px;margin-bottom:14px">${defItem.promptHtml}</p>
      <div class="options-grid" style="grid-template-columns:1fr">
        ${defItem.shuffledOptions.map((optText, idx) => {
          let cls = "";
          if (currentGrading) {
            if (idx === defItem.shuffledCorrectIndex) cls = "correct";
            else if (selectedIdx === idx) cls = "wrong";
          } else if (selectedIdx === idx) {
            cls = "selected-option";
          }
          return `
            <button class="choice-option ${cls}" ${dataAttrPrefix}="${idx}" ${currentGrading ? "disabled" : ""}>
              <span class="badge badge-norma">${letters[idx]}</span>
              <span style="flex:1">${optText}</span>
            </button>
          `;
        }).join("")}
      </div>
      ${currentGrading ? `
        <div class="steps-box">
          <div class="steps-head">${correctResult ? "✅ Correcto (5/5 pts)" : "❌ Incorrecto (0/5 pts)"}</div>
          <div class="steps-body"><p>${defItem.explanation}</p></div>
        </div>
      ` : ""}
    </article>
  `;
}

function renderTfMiniList(tfItems, tfChoices, tfResults) {
  return `
    <article class="quiz-card">
      <h3 class="law-title" style="margin-bottom:12px">Parte B — Verdadero / Falso Capcioso (5 × 1 pt = 5 pts)</h3>
      <div class="checklist-stack">
        ${tfItems.map((tf, idx) => {
          const val = tfChoices[idx];
          const ok = tfResults ? tfResults[idx] : null;
          return `
            <div class="matrix-card-row">
              <div class="law-card-top" style="margin-bottom:8px">
                <span class="badge badge-unit">${tf.unidad}</span>
                <span class="badge badge-norma">${tf.norma}</span>
              </div>
              <p class="matrix-desc"><strong>${idx + 1}.</strong> ${tf.statementHtml}</p>
              <div class="options-grid">
                ${[
                  { v: true, label: "Verdadero" },
                  { v: false, label: "Falso" }
                ].map((opt) => {
                  let cls = "";
                  if (currentGrading) {
                    if (opt.v === tf.answer) cls = "correct";
                    else if (val === opt.v) cls = "wrong";
                  } else if (val === opt.v) {
                    cls = "selected-option";
                  }
                  return `
                    <button class="choice-option ${cls}" data-exam-tf-idx="${idx}" data-exam-tf-val="${opt.v}" ${currentGrading ? "disabled" : ""}>
                      <span style="font-weight:700">${opt.label}</span>
                    </button>
                  `;
                }).join("")}
              </div>
              ${currentGrading ? `
                <div class="trap-box">
                  <strong>${ok ? "✅ +1 pt" : "❌ 0 pts"} — Radar Cazabobos:</strong> ${tf.radarTrap}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
    </article>
  `;
}

function renderExamSummaryBanner() {
  if (!currentGrading) return "";
  const g = currentGrading;
  return `
    <article class="quiz-card exam-result-banner ${g.passed ? "is-pass" : "is-fail"}">
      <div class="exam-score-row">
        <div>
          <span class="badge ${g.passed ? "badge-norma" : "badge-red"}">${g.passed ? "✅ APROBADO (≥ 60)" : "❌ DESAPROBADO (< 60)"}</span>
          <h3 style="font-size:22px;font-weight:800;margin-top:8px">Nota Final: ${g.percentage} / 100 pts</h3>
          <p class="view-lead">Podés navegar por los puntos 1 al 7 abajo para revisar cada fórmula, fallo y Radar Cazabobos.</p>
        </div>
        <button class="btn btn-primary" id="btn-exam-retry-top">🔄 Generar Otro Final</button>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Punto</th><th>Tema</th><th>Puntaje</th></tr></thead>
          <tbody>
            ${g.sections.map((s) => `
              <tr>
                <td><strong>P${s.number}</strong></td>
                <td>${s.title}</td>
                <td><strong>${s.earnedPoints} / ${s.maxPoints}</strong></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </article>
  `;
}

function renderPointContent(pt, ans, secGrade) {
  const showHint = pt.problem?.topicKey === "te"; // UCASAL sí entrega tabla 1338/96

  if (pt.kind === "problem") {
    return renderProblemBodyHtml(pt.problem, ans, secGrade?.probEval || null, { showHintTable: showHint });
  }

  if (pt.kind === "compound_legal") {
    return `
      ${renderProblemBodyHtml(pt.problem, ans.problem, secGrade?.probEval || null, { showHintTable: true })}
      ${renderDefCard(pt.defItem, ans.defChoice, secGrade?.defOk, "data-exam-p1-def")}
    `;
  }

  if (pt.kind === "def_pair") {
    return pt.items
      .map((defItem, idx) => renderDefCard(defItem, ans[idx], secGrade?.itemResults?.[idx], `data-exam-p6-idx="${idx}" data-exam-p6-opt`))
      .join("");
  }

  // compound_fire_tf
  return `
    ${renderProblemBodyHtml(pt.problem, ans.problem, secGrade?.probEval || null, { showHintTable: false })}
    ${renderTfMiniList(pt.tfItems, ans.tfChoices, secGrade?.tfResults || null)}
  `;
}

export function renderExamView(container) {
  if (!currentExam || (currentExam.scope !== appState.settings.programScope && !currentGrading)) {
    startNewExam();
  }

  const pt = currentExam.points[activePointIdx];
  const ans = currentAnswers[pt.id];
  const secGrade = currentGrading?.sections?.[activePointIdx] || null;
  const history = appState.stats.examHistory || [];

  container.innerHTML = `
    <section class="view-wrapper animate-fade-in">
      <div class="exam-topbar">
        <div>
          <h2 class="view-title">Simulacro de Examen Final (${currentExam.scope === "FULL_U1_U7" ? "Programa U1–U7" : "Modelo 2026"})</h2>
          <p class="view-lead">7 puntos parametrizados (${currentExam.totalMaxPoints} pts totales, aprobación 60/100). Cada nuevo final genera casos y números distintos.</p>
        </div>
        <div class="exam-controls-row">
          <div class="timer-pill" aria-live="polite">⏱️ <span id="exam-timer-display">${timerText}</span></div>
          <button class="btn btn-secondary" id="btn-new-exam">🔄 Nuevo Modelo</button>
          <button class="btn btn-primary" id="btn-submit-exam" ${currentGrading ? "disabled" : ""}>📝 Entregar Final</button>
        </div>
      </div>

      ${renderExamSummaryBanner()}

      <div class="filter-bar">
        ${currentExam.points.map((p, idx) => {
          const touched = hasUserTouchedPoint(p, currentAnswers[p.id]);
          const sec = currentGrading?.sections?.[idx];
          const suffix = sec ? ` (${sec.earnedPoints}/${sec.maxPoints})` : touched ? " •" : "";
          return `
            <button class="chip ${activePointIdx === idx ? "active" : ""}" data-exam-step="${idx}">
              ${p.label}${suffix}
            </button>
          `;
        }).join("")}
      </div>

      <div id="exam-point-host">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap">
          <h3 style="font-size:17px;font-weight:800">${pt.title}</h3>
          <span class="badge badge-norma">${pt.maxPoints} puntos</span>
        </div>
        ${renderPointContent(pt, ans, secGrade)}
      </div>

      <div class="drill-actions-bar" style="justify-content:space-between">
        <button class="btn btn-secondary" id="btn-exam-prev" ${activePointIdx === 0 ? "disabled" : ""}>← Punto anterior</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${activePointIdx < currentExam.points.length - 1
            ? `<button class="btn btn-primary" id="btn-exam-next">Siguiente punto →</button>`
            : `<button class="btn btn-primary" id="btn-submit-exam-bottom" ${currentGrading ? "disabled" : ""}>✅ Entregar y Corregir Final</button>`
          }
        </div>
      </div>

      ${history.length > 0 ? `
        <article class="quiz-card" style="margin-top:20px">
          <h3 class="law-title" style="margin-bottom:8px">Últimos Simulacros Guardados</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Fecha</th><th>Modalidad</th><th>Nota</th><th>Estado</th></tr></thead>
              <tbody>
                ${history.slice(0, 5).map((h) => `
                  <tr>
                    <td>${new Date(h.dateIso).toLocaleString("es-AR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</td>
                    <td>${h.scope === "FULL_U1_U7" ? "U1–U7 Completo" : "Modelo 2026"}</td>
                    <td><strong>${h.score} / 100</strong></td>
                    <td>${h.passed ? "✅ Aprobado" : "❌ Desaprobado"}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </article>
      ` : ""}
    </section>
  `;

  const host = container.querySelector("#exam-point-host");
  if (host && !currentGrading) {
    if (pt.kind === "problem") bindProblemInputs(host, ans);
    else if (pt.kind === "compound_legal" || pt.kind === "compound_fire_tf") bindProblemInputs(host, ans.problem);
  }

  container.querySelectorAll("[data-exam-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePointIdx = Number(btn.dataset.examStep);
      renderExamView(container);
    });
  });

  container.querySelectorAll("[data-exam-p1-def]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentGrading) return;
      ans.defChoice = Number(btn.dataset.examP1Def);
      renderExamView(container);
    });
  });

  container.querySelectorAll("[data-exam-p6-opt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentGrading) return;
      const itemIdx = Number(btn.dataset.examP6Idx);
      const optIdx = Number(btn.dataset.examP6Opt);
      ans[itemIdx] = optIdx;
      renderExamView(container);
    });
  });

  container.querySelectorAll("[data-exam-tf-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentGrading) return;
      const tfIdx = Number(btn.dataset.examTfIdx);
      ans.tfChoices[tfIdx] = btn.dataset.examTfVal === "true";
      renderExamView(container);
    });
  });

  const bindNew = (sel) => {
    const el = container.querySelector(sel);
    if (el) el.addEventListener("click", () => { startNewExam(); renderExamView(container); });
  };
  bindNew("#btn-new-exam");
  bindNew("#btn-exam-retry-top");

  const bindSubmit = (sel) => {
    const el = container.querySelector(sel);
    if (el) el.addEventListener("click", submitCurrentExam);
  };
  bindSubmit("#btn-submit-exam");
  bindSubmit("#btn-submit-exam-bottom");

  const prev = container.querySelector("#btn-exam-prev");
  if (prev) prev.addEventListener("click", () => { activePointIdx = Math.max(0, activePointIdx - 1); renderExamView(container); });

  const next = container.querySelector("#btn-exam-next");
  if (next) next.addEventListener("click", () => { activePointIdx = Math.min(currentExam.points.length - 1, activePointIdx + 1); renderExamView(container); });
}
