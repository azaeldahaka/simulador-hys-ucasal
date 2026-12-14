/**
 * Renderizador y Evaluador Compartido de Ejercicios Prácticos.
 * Reutilizado por DrillsView (entrenador libre) y ExamView (Simulacro 100 pts).
 */
import { gradeNumericField, gradeChecklist, gradeMatrixRows } from "../core/grader.js";
import { RADAR_META } from "../data/laws-radar.js";
import { renderElectricSvg } from "./svg-3fn.js";

export function createEmptyAnswerState() {
  return {
    fields: {},
    selects: {},
    checklist: [],
    matrix: [{}, {}, {}, {}]
  };
}

export function evaluateProblem(problem, answerState) {
  const fieldResults = {};
  let totalParts = 0;
  let earnedParts = 0;

  (problem.fields || []).forEach((f) => {
    totalParts += 1;
    const res = gradeNumericField(answerState.fields[f.key] || "", f.expected, {
      absTolerance: f.absTolerance ?? 0.05,
      integerOnly: Boolean(f.integerOnly)
    });
    fieldResults[f.key] = res;
    if (res.correct) earnedParts += 1;
  });

  const selectResults = {};
  (problem.selects || []).forEach((s) => {
    totalParts += 1;
    const userVal = answerState.selects[s.key] || "";
    const ok = userVal === s.expected;
    selectResults[s.key] = { ok, expected: s.expected, userVal };
    if (ok) earnedParts += 1;
  });

  let checklistResult = null;
  if (problem.checklistOptions) {
    totalParts += 2;
    checklistResult = gradeChecklist(
      answerState.checklist || [],
      problem.checklistRequired || [],
      problem.checklistForbidden || []
    );
    earnedParts += checklistResult.ratio * 2;
  }

  let matrixResult = null;
  if (problem.expectedMatrixRows) {
    totalParts += 4;
    matrixResult = gradeMatrixRows(answerState.matrix || [], problem.expectedMatrixRows);
    earnedParts += matrixResult.ratio * 4;
  }

  const scoreRatio = totalParts > 0 ? Math.min(1, earnedParts / totalParts) : 0;
  return {
    scoreRatio,
    percentage: Math.round(scoreRatio * 100),
    allCorrect: scoreRatio >= 0.999,
    fieldResults,
    selectResults,
    checklistResult,
    matrixResult
  };
}

export function renderProblemBodyHtml(problem, answerState, evalResult = null, opts = {}) {
  const { showHintTable = true } = opts;
  const radarMeta = RADAR_META[problem.radar || "red"];

  return `
    <article class="quiz-card">
      <div class="law-card-top" style="margin-bottom:10px">
        <div class="law-badges">
          <span class="badge ${radarMeta.badgeClass}">${radarMeta.label}</span>
          <span class="badge badge-unit">${problem.unidad}</span>
        </div>
        <span class="badge badge-norma">${problem.norma}</span>
      </div>

      <h3 class="law-title" style="margin-bottom:10px">${problem.title}</h3>
      <div class="law-summary">${problem.statementHtml}</div>

      ${showHintTable && problem.hintTableHtml ? `
        <details style="margin-top:10px">
          <summary style="cursor:pointer;color:var(--accent-light);font-size:13px;font-weight:700">📊 Ver tabla de referencia rápida</summary>
          ${problem.hintTableHtml}
        </details>
      ` : ""}

      ${problem.diagram ? renderElectricSvg(problem.diagram) : ""}

      ${renderMatrixInputs(problem, answerState, evalResult)}
      ${renderNumericFields(problem, answerState, evalResult)}
      ${renderSelects(problem, answerState, evalResult)}
      ${renderChecklist(problem, answerState, evalResult)}
      ${evalResult ? renderFeedbackSteps(problem, evalResult) : ""}
    </article>
  `;
}

function renderMatrixInputs(problem, answerState, evalResult) {
  if (!problem.matrixRows) return "";
  return `
    <div class="matrix-section">
      <div class="matrix-header-lbl">Cuadro de Evaluación (Matriz P × G + Orden #1 al #4)</div>
      <div class="matrix-cards">
        ${problem.matrixRows.map((row, i) => {
          const cur = (answerState.matrix && answerState.matrix[i]) || {};
          const rowRes = evalResult?.matrixResult?.rowDetails?.[i];
          const exp = problem.expectedMatrixRows[i];
          return `
            <div class="matrix-card-row">
              <div class="matrix-desc"><strong>${i + 1}.</strong> ${row.desc}</div>
              <div class="matrix-selects-grid">
                <label class="mini-field ${rowRes ? (rowRes.P ? "is-ok" : "is-err") : ""}">
                  <span>P (1–3)</span>
                  <select class="select-input" data-matrix-idx="${i}" data-matrix-key="P" ${evalResult ? "disabled" : ""}>
                    <option value="">--</option>
                    ${["1", "2", "3"].map((v) => `<option value="${v}" ${cur.P === v ? "selected" : ""}>${v}</option>`).join("")}
                  </select>
                </label>
                <label class="mini-field ${rowRes ? (rowRes.G ? "is-ok" : "is-err") : ""}">
                  <span>G (A–C)</span>
                  <select class="select-input" data-matrix-idx="${i}" data-matrix-key="G" ${evalResult ? "disabled" : ""}>
                    <option value="">--</option>
                    ${["A", "B", "C"].map((v) => `<option value="${v}" ${cur.G === v ? "selected" : ""}>${v}</option>`).join("")}
                  </select>
                </label>
                <label class="mini-field ${rowRes ? (rowRes.nivel ? "is-ok" : "is-err") : ""}">
                  <span>Nivel</span>
                  <select class="select-input" data-matrix-idx="${i}" data-matrix-key="nivel" ${evalResult ? "disabled" : ""}>
                    <option value="">--</option>
                    ${["No significativo", "Poco significativo", "Moderado", "Significativo", "Intolerable"].map(
                      (v) => `<option value="${v}" ${cur.nivel === v ? "selected" : ""}>${v}</option>`
                    ).join("")}
                  </select>
                </label>
                <label class="mini-field ${rowRes ? (rowRes.prioridad ? "is-ok" : "is-err") : ""}">
                  <span>Orden #</span>
                  <select class="select-input" data-matrix-idx="${i}" data-matrix-key="prioridad" ${evalResult ? "disabled" : ""}>
                    <option value="">--</option>
                    ${["1", "2", "3", "4"].map((v) => `<option value="${v}" ${cur.prioridad === v ? "selected" : ""}>#${v}</option>`).join("")}
                  </select>
                </label>
              </div>
              ${rowRes && (!rowRes.P || !rowRes.G || !rowRes.nivel || !rowRes.prioridad) ? `
                <div class="field-expected">Correcto: <strong>${exp.P}${exp.G} (${exp.nivel})</strong> &rarr; Prioridad <strong>#${exp.prioridad}</strong></div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function renderNumericFields(problem, answerState, evalResult) {
  if (!problem.fields || problem.fields.length === 0) return "";
  return `
    <div class="drill-fields-grid">
      ${problem.fields.map((f) => {
        const val = answerState.fields[f.key] ?? "";
        const res = evalResult?.fieldResults?.[f.key];
        const statusClass = res ? (res.correct ? "is-ok" : "is-err") : "";
        return `
          <label class="field-box ${statusClass}">
            <span class="field-label">${f.label} ${f.unit ? `<small>(${f.unit})</small>` : ""}</span>
            <input
              type="text"
              inputmode="decimal"
              class="num-input"
              data-field-key="${f.key}"
              placeholder="Ej: 12,5"
              value="${String(val).replace(/"/g, "&quot;")}"
              ${evalResult ? "disabled" : ""}
            />
            ${res ? `
              <span class="field-feedback ${res.correct ? "ok" : "err"}">
                ${res.correct ? "✅ Correcto" : `❌ Esperado: ${f.expected}${f.unit ? " " + f.unit : ""}`}
              </span>
            ` : ""}
          </label>
        `;
      }).join("")}
    </div>
  `;
}

function renderSelects(problem, answerState, evalResult) {
  if (!problem.selects || problem.selects.length === 0) return "";
  return `
    <div class="drill-fields-grid">
      ${problem.selects.map((s) => {
        const val = answerState.selects[s.key] ?? "";
        const res = evalResult?.selectResults?.[s.key];
        const statusClass = res ? (res.ok ? "is-ok" : "is-err") : "";
        return `
          <label class="field-box ${statusClass}">
            <span class="field-label">${s.label}</span>
            <select class="select-input" data-select-key="${s.key}" ${evalResult ? "disabled" : ""}>
              <option value="">Elegir opción...</option>
              ${s.options.map((opt) => `<option value="${opt.replace(/"/g, "&quot;")}" ${val === opt ? "selected" : ""}>${opt}</option>`).join("")}
            </select>
            ${res ? `
              <span class="field-feedback ${res.ok ? "ok" : "err"}">
                ${res.ok ? "✅ Correcto" : `❌ Correcto: ${res.expected}`}
              </span>
            ` : ""}
          </label>
        `;
      }).join("")}
    </div>
  `;
}

function renderChecklist(problem, answerState, evalResult) {
  if (!problem.checklistOptions) return "";
  const selected = new Set(answerState.checklist || []);
  const req = new Set(problem.checklistRequired || []);
  return `
    <div class="checklist-section">
      <div class="matrix-header-lbl">${problem.checklistPrompt || "Marcá las respuestas correctas:"}</div>
      <div class="checklist-stack">
        ${problem.checklistOptions.map((opt) => {
          const isChecked = selected.has(opt.id);
          let cls = "";
          if (evalResult) {
            if (isChecked && req.has(opt.id)) cls = "is-ok";
            else if (isChecked && !req.has(opt.id)) cls = "is-err";
            else if (!isChecked && req.has(opt.id)) cls = "is-missed";
          }
          return `
            <label class="check-option ${cls}">
              <input type="checkbox" data-check-id="${opt.id}" ${isChecked ? "checked" : ""} ${evalResult ? "disabled" : ""} />
              <span>${opt.text}</span>
            </label>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function renderFeedbackSteps(problem, evalResult) {
  return `
    <div class="steps-box">
      <div class="steps-head">
        <span>${evalResult.allCorrect ? "✅ ¡Ejercicio completo correcto!" : `📊 Resultado: ${evalResult.percentage}%`}</span>
      </div>
      <div class="steps-body">
        ${(problem.stepsHtml || []).join("")}
      </div>
    </div>
  `;
}

export function bindProblemInputs(rootEl, answerState, onChange = null) {
  rootEl.querySelectorAll("[data-field-key]").forEach((inp) => {
    inp.addEventListener("input", (e) => {
      answerState.fields[inp.dataset.fieldKey] = e.target.value;
      if (onChange) onChange();
    });
  });

  rootEl.querySelectorAll("[data-select-key]").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      answerState.selects[sel.dataset.selectKey] = e.target.value;
      if (onChange) onChange();
    });
  });

  rootEl.querySelectorAll("[data-check-id]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const checkedIds = [...rootEl.querySelectorAll("[data-check-id]:checked")].map((c) => c.dataset.checkId);
      answerState.checklist = checkedIds;
      if (onChange) onChange();
    });
  });

  rootEl.querySelectorAll("[data-matrix-idx]").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const idx = Number(sel.dataset.matrixIdx);
      const key = sel.dataset.matrixKey;
      if (!answerState.matrix[idx]) answerState.matrix[idx] = {};
      answerState.matrix[idx][key] = e.target.value;
      if (onChange) onChange();
    });
  });
}
