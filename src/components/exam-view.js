/**
 * Vista: Generador y Simulacro Completo de Examen Final HyS (100 pts, corte 60/100).
 * - Navegación punto por punto con scroll automático arriba.
 * - Vista única completa de los 7 puntos calificados al finalizar o al reabrir un simulacro guardado.
 * - Exportación 100% offline: PDF Completo, Tarjeta Resumen PNG e Imagen Completa PNG.
 */
import { appState } from "../core/state.js";
import { scrollPageTop } from "../core/dom.js";
import { ExamTimer } from "../core/timer.js";
import {
  exportExamPdf,
  exportSummaryCardPng,
  exportFullExamPng
} from "../core/exporter.js";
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
let currentDateIso = null;
let viewingSavedId = null;
let activePointIdx = 0;
let examTimer = null;
let timerText = "90:00";
let timerRunning = false;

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
      timerRunning = false;
      submitCurrentExam();
    }
  );
  timerRunning = false;
  timerText = examTimer.formatTime();
}

function toggleExamTimer() {
  if (!examTimer || currentGrading) return;
  if (examTimer.isRunning) {
    examTimer.stop();
    timerRunning = false;
  } else {
    examTimer.start();
    timerRunning = true;
  }
  const btn = document.getElementById("btn-toggle-timer");
  const icon = document.getElementById("exam-timer-icon");
  if (btn) {
    btn.classList.toggle("is-running", timerRunning);
    btn.classList.toggle("is-paused", !timerRunning);
    btn.title = timerRunning ? "Pausar reloj" : "Iniciar reloj";
  }
  if (icon) icon.textContent = timerRunning ? "⏸" : "▶";
}

function startNewExam() {
  currentExam = buildFinalExamModel(appState.settings.programScope);
  currentAnswers = createEmptyExamAnswers(currentExam);
  currentGrading = null;
  currentDateIso = null;
  viewingSavedId = null;
  activePointIdx = 0;
  stopAndResetTimer(appState.settings.examDurationMinutes || 90);
}

function submitCurrentExam() {
  if (!currentExam || currentGrading) return;
  if (examTimer) examTimer.stop();
  timerRunning = false;
  currentGrading = gradeFinalExam(currentExam, currentAnswers);
  currentDateIso = new Date().toISOString();
  viewingSavedId = currentExam.id;

  appState.recordExamResult({
    id: currentExam.id,
    dateIso: currentDateIso,
    scope: currentExam.scope,
    score: currentGrading.percentage,
    passed: currentGrading.passed,
    snapshot: {
      exam: JSON.parse(JSON.stringify(currentExam)),
      answers: JSON.parse(JSON.stringify(currentAnswers)),
      grading: JSON.parse(JSON.stringify(currentGrading))
    }
  });

  const mainEl = document.getElementById("app-content");
  if (mainEl && appState.currentMode === "exam") {
    renderExamView(mainEl);
    scrollPageTop();
  }
}

function openSavedExam(historyEntry, container) {
  if (!historyEntry || !historyEntry.snapshot) return;
  if (examTimer) examTimer.stop();
  currentExam = JSON.parse(JSON.stringify(historyEntry.snapshot.exam));
  currentAnswers = JSON.parse(JSON.stringify(historyEntry.snapshot.answers));
  currentGrading = JSON.parse(JSON.stringify(historyEntry.snapshot.grading));
  currentDateIso = historyEntry.dateIso;
  viewingSavedId = historyEntry.id || historyEntry.dateIso;
  renderExamView(container);
  scrollPageTop();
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
      <div class="options-grid" style="grid-template-columns:minmax(0, 1fr)">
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
          <div class="steps-head">${correctResult ? "✅ Correcto (5 / 5 pts)" : selectedIdx === null ? "⚪ Sin responder (0 / 5 pts)" : "❌ Incorrecto (0 / 5 pts)"}</div>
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
                  <strong>${ok ? "✅ +1 pt" : val === null ? "⚪ Sin responder (0 pts)" : "❌ 0 pts"} — Radar Cazabobos:</strong> ${tf.radarTrap}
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
  const formattedDate = currentDateIso
    ? new Date(currentDateIso).toLocaleString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })
    : "";

  return `
    <article class="quiz-card exam-result-banner ${g.passed ? "is-pass" : "is-fail"}">
      <div class="exam-score-row">
        <div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <span class="badge ${g.passed ? "badge-norma" : "badge-red"}">${g.passed ? "✅ APROBADO (≥ 60/100)" : "❌ DESAPROBADO (< 60/100)"}</span>
            ${formattedDate ? `<span class="badge badge-unit">📅 ${formattedDate}</span>` : ""}
          </div>
          <h3 style="font-size:24px;font-weight:800;margin-top:8px">Calificación Final: ${g.percentage} / 100 pts</h3>
          <p class="view-lead">Abajo tenés los <strong>7 puntos completos en orden</strong> con su calificación individual y corrección desarrollada.</p>
        </div>
        <button class="btn btn-primary no-export" id="btn-exam-retry-top">🔄 Generar Otro Final</button>
      </div>

      <div class="export-actions-bar no-export">
        <button class="btn btn-secondary" id="btn-export-pdf" title="Guardar o compartir el examen completo en PDF vectorial">
          📄 PDF Completo
        </button>
        <button class="btn btn-secondary" id="btn-export-card-png" title="Compartir tarjeta resumen con nota y desglose P1–P7">
          🪪 Imagen Resumen
        </button>
        <button class="btn btn-secondary" id="btn-export-full-png" title="Generar imagen PNG larga con los 7 puntos completos">
          🖼️ Imagen Completa (P1–P7)
        </button>
        <span id="export-status-msg" class="export-status-msg" aria-live="polite"></span>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Punto</th><th>Tema Evaluado</th><th>Calificación</th></tr></thead>
          <tbody>
            ${g.sections.map((s) => {
              const full = s.earnedPoints >= s.maxPoints - 0.05;
              const zero = s.earnedPoints <= 0.05;
              const badgeCls = full ? "badge-norma" : zero ? "badge-red" : "badge-yellow";
              return `
                <tr>
                  <td><a href="#exam-graded-${s.id}" style="color:var(--accent-light);font-weight:800;text-decoration:none">P${s.number}</a></td>
                  <td>${s.title}</td>
                  <td><span class="badge ${badgeCls}">${s.earnedPoints} / ${s.maxPoints} pts</span></td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </article>
  `;
}

function renderPointContent(pt, ans, secGrade) {
  const showHint = pt.problem?.topicKey === "te";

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

  return `
    ${renderProblemBodyHtml(pt.problem, ans.problem, secGrade?.probEval || null, { showHintTable: false })}
    ${renderTfMiniList(pt.tfItems, ans.tfChoices, secGrade?.tfResults || null)}
  `;
}

function renderAllGradedPoints() {
  return currentExam.points
    .map((p, idx) => {
      const sec = currentGrading.sections[idx];
      const full = sec.earnedPoints >= sec.maxPoints - 0.05;
      const zero = sec.earnedPoints <= 0.05;
      const badgeCls = full ? "badge-norma" : zero ? "badge-red" : "badge-yellow";

      return `
        <section id="exam-graded-${p.id}" class="graded-point-block">
          <div class="graded-point-header">
            <h3 style="font-size:18px;font-weight:800">${p.title}</h3>
            <span class="badge ${badgeCls}" style="font-size:13px;padding:6px 10px">
              Calificación: ${sec.earnedPoints} / ${sec.maxPoints} pts
            </span>
          </div>
          ${renderPointContent(p, currentAnswers[p.id], sec)}
        </section>
      `;
    })
    .join("");
}

function renderHistoryList(history) {
  const list = history || [];
  if (list.length === 0) {
    return `
      <article class="quiz-card saved-history-card" style="margin-top:24px">
        <h3 class="law-title">Últimos Simulacros Guardados</h3>
        <p class="view-lead" style="margin-top:6px">
          Todavía no hay simulacros guardados en esta dirección o navegador. Apenas finalices un modelo, aparecerá acá para volver a abrirlo completo o compartirlo.
        </p>
      </article>
    `;
  }
  const hasLegacy = list.some((h) => !h.snapshot || !h.snapshot.exam || !h.snapshot.grading);

  return `
    <article class="quiz-card saved-history-card" style="margin-top:24px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <div>
          <h3 class="law-title">Últimos Simulacros Guardados</h3>
          <p style="font-size:12.5px;color:var(--text-muted);margin-top:2px">Tocá cualquier modelo guardado para abrirlo completo con sus 7 puntos</p>
        </div>
        ${hasLegacy ? `<button type="button" class="btn btn-secondary" style="min-height:34px;padding:6px 12px;font-size:12px" id="btn-prune-legacy">Limpiar antiguos</button>` : ""}
      </div>

      <div class="saved-history-list">
        ${history.slice(0, 10).map((h, idx) => {
          const hasSnap = Boolean(h.snapshot && h.snapshot.exam && h.snapshot.grading);
          const entryKey = h.id || h.dateIso;
          const isViewing = currentGrading && viewingSavedId === entryKey;
          const dateTxt = new Date(h.dateIso).toLocaleString("es-AR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
          const scopeTxt = h.scope === "FULL_U1_U7" ? "Programa U1–U7" : "Modelo 2026";
          const statusTxt = h.passed ? "Aprobado" : "Desaprobado";
          const badgeCls = h.passed ? "badge-norma" : "badge-red";

          if (!hasSnap) {
            return `
              <div class="saved-history-row is-legacy">
                <div class="saved-history-meta">
                  <strong>${dateTxt} · ${scopeTxt}</strong>
                  <span>Solo nota guardada (versión anterior)</span>
                </div>
                <div class="saved-history-right">
                  <span class="badge ${badgeCls}">${h.score}/100 · ${statusTxt}</span>
                </div>
              </div>
            `;
          }

          return `
            <button
              type="button"
              class="saved-history-row is-clickable ${isViewing ? "is-active-history" : ""}"
              data-open-saved-idx="${idx}"
            >
              <div class="saved-history-meta">
                <strong>${dateTxt} · ${scopeTxt}</strong>
                <span>${isViewing ? "Abierto actualmente" : "Tocar para revisar P1–P7"}</span>
              </div>
              <div class="saved-history-right">
                <span class="badge ${badgeCls}">${h.score}/100 · ${statusTxt}</span>
                <span class="saved-history-chevron" aria-hidden="true">›</span>
              </div>
            </button>
          `;
        }).join("")}
      </div>
    </article>
  `;
}

export function renderExamView(container) {
  if (!currentExam || (currentExam.scope !== appState.settings.programScope && !currentGrading)) {
    startNewExam();
  }

  const pt = currentExam.points[activePointIdx];
  const ans = currentAnswers[pt.id];
  const history = appState.stats.examHistory || [];
  const scopeTitle = currentExam.scope === "FULL_U1_U7" ? "Programa U1–U7" : "Modelo 2026";

  container.innerHTML = `
    <section class="view-wrapper animate-fade-in">
      <div class="exam-topbar no-print">
        <div>
          <h2 class="view-title">Simulacro de Examen Final (${scopeTitle})</h2>
          <p class="view-lead">7 puntos parametrizados (${currentExam.totalMaxPoints} pts totales, aprobación 60/100). Cada nuevo final genera casos y números distintos.</p>
        </div>
        <div class="exam-controls-row">
          ${!currentGrading ? `
            <button
              type="button"
              id="btn-toggle-timer"
              class="timer-pill ${timerRunning ? "is-running" : "is-paused"}"
              aria-live="polite"
              title="${timerRunning ? "Pausar reloj" : "Iniciar reloj"}"
            >
              <span id="exam-timer-icon">${timerRunning ? "⏸" : "▶"}</span>
              <span id="exam-timer-display">${timerText}</span>
            </button>
          ` : ""}
          <button type="button" class="btn btn-secondary btn-compact" id="btn-new-exam">🔄 Nuevo</button>
          ${!currentGrading ? `<button type="button" class="btn btn-primary btn-compact" id="btn-submit-exam">✓ Finalizar</button>` : ""}
        </div>
      </div>

      ${currentGrading ? `
        <div id="exam-export-root">
          <div class="print-report-header">
            <h1>Simulador Final — Higiene y Seguridad (UCASAL)</h1>
            <p>Modalidad: ${scopeTitle} • Calificación: ${currentGrading.percentage} / 100 pts (${currentGrading.passed ? "APROBADO" : "DESAPROBADO"}) • Fecha: ${currentDateIso ? new Date(currentDateIso).toLocaleString("es-AR") : ""}</p>
          </div>

          ${renderExamSummaryBanner()}

          <div class="filter-bar no-export">
            ${currentExam.points.map((p, idx) => {
              const sec = currentGrading.sections[idx];
              return `
                <button class="chip" data-jump-graded="exam-graded-${p.id}">
                  ${p.label} (${sec.earnedPoints}/${sec.maxPoints})
                </button>
              `;
            }).join("")}
          </div>

          <div id="exam-all-graded-list">
            ${renderAllGradedPoints()}
          </div>
        </div>

        <div class="drill-actions-bar no-print" style="justify-content:space-between;margin-top:18px">
          <button class="btn btn-secondary" id="btn-back-top">↑ Subir al Resumen</button>
          <button class="btn btn-primary" id="btn-exam-retry-bottom">🔄 Generar Otro Final</button>
        </div>
      ` : `
        <div class="exam-step-rail" aria-label="Puntos del examen">
          ${currentExam.points.map((p, idx) => {
            const touched = hasUserTouchedPoint(p, currentAnswers[p.id]);
            return `
              <button
                type="button"
                class="step-rail-btn ${activePointIdx === idx ? "active" : ""} ${touched ? "is-touched" : ""}"
                data-exam-step="${idx}"
              >
                <span>P${p.number}</span>
                ${touched ? `<span class="step-dot" aria-hidden="true"></span>` : ""}
              </button>
            `;
          }).join("")}
        </div>

        <div id="exam-point-host">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap">
            <h3 style="font-size:17px;font-weight:800">${pt.title}</h3>
            <span class="badge badge-norma">${pt.maxPoints} puntos</span>
          </div>
          ${renderPointContent(pt, ans, null)}
        </div>

        <div class="drill-actions-bar" style="justify-content:space-between">
          <button class="btn btn-secondary" id="btn-exam-prev" ${activePointIdx === 0 ? "disabled" : ""}>← Punto anterior</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${activePointIdx < currentExam.points.length - 1
              ? `<button class="btn btn-primary" id="btn-exam-next">Siguiente punto →</button>`
              : `<button class="btn btn-primary" id="btn-submit-exam-bottom">✅ Finalizar y Corregir Final</button>`
            }
          </div>
        </div>
      `}

      ${renderHistoryList(history)}
    </section>
  `;

  const host = container.querySelector("#exam-point-host");
  if (host && !currentGrading) {
    if (pt.kind === "problem") bindProblemInputs(host, ans);
    else if (pt.kind === "compound_legal" || pt.kind === "compound_fire_tf") bindProblemInputs(host, ans.problem);
  }

  // Reabrir simulacros guardados (toda la fila es un <button> nativo)
  container.querySelectorAll("[data-open-saved-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.openSavedIdx);
      openSavedExam(history[idx], container);
    });
  });

  const btnPrune = container.querySelector("#btn-prune-legacy");
  if (btnPrune) {
    btnPrune.addEventListener("click", () => {
      appState.pruneLegacyExams();
      renderExamView(container);
    });
  }

  // Botones de Exportación (PDF / Tarjeta Resumen PNG / Imagen Completa PNG)
  const statusEl = container.querySelector("#export-status-msg");
  const setStatus = (txt) => { if (statusEl) statusEl.textContent = txt; };

  const btnPdf = container.querySelector("#btn-export-pdf");
  if (btnPdf) {
    btnPdf.addEventListener("click", () => {
      exportExamPdf({ exam: currentExam, grading: currentGrading, dateIso: currentDateIso });
    });
  }

  const btnCardPng = container.querySelector("#btn-export-card-png");
  if (btnCardPng) {
    btnCardPng.addEventListener("click", async () => {
      try {
        btnCardPng.disabled = true;
        setStatus("Generando tarjeta PNG...");
        await exportSummaryCardPng({ exam: currentExam, grading: currentGrading, dateIso: currentDateIso });
        setStatus("✅ Tarjeta lista");
      } catch (err) {
        console.error(err);
        setStatus("⚠️ Error al exportar tarjeta");
      } finally {
        btnCardPng.disabled = false;
      }
    });
  }

  const btnFullPng = container.querySelector("#btn-export-full-png");
  if (btnFullPng) {
    btnFullPng.addEventListener("click", async () => {
      try {
        btnFullPng.disabled = true;
        setStatus("Capturando los 7 puntos...");
        const root = container.querySelector("#exam-export-root");
        await exportFullExamPng(root, { exam: currentExam, grading: currentGrading });
        setStatus("✅ Imagen completa lista");
      } catch (err) {
        console.error(err);
        setStatus("⚠️ Usá PDF Completo o Imagen Resumen en este navegador");
      } finally {
        btnFullPng.disabled = false;
      }
    });
  }

  container.querySelectorAll("[data-exam-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePointIdx = Number(btn.dataset.examStep);
      renderExamView(container);
      scrollPageTop();
    });
  });

  container.querySelectorAll("[data-jump-graded]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.jumpGraded);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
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

  const btnTimer = container.querySelector("#btn-toggle-timer");
  if (btnTimer) btnTimer.addEventListener("click", toggleExamTimer);

  const bindNew = (sel) => {
    const el = container.querySelector(sel);
    if (el) {
      el.addEventListener("click", () => {
        startNewExam();
        renderExamView(container);
        scrollPageTop();
      });
    }
  };
  bindNew("#btn-new-exam");
  bindNew("#btn-exam-retry-top");
  bindNew("#btn-exam-retry-bottom");

  const btnBackTop = container.querySelector("#btn-back-top");
  if (btnBackTop) btnBackTop.addEventListener("click", scrollPageTop);

  const bindSubmit = (sel) => {
    const el = container.querySelector(sel);
    if (el) el.addEventListener("click", submitCurrentExam);
  };
  bindSubmit("#btn-submit-exam");
  bindSubmit("#btn-submit-exam-bottom");

  const prev = container.querySelector("#btn-exam-prev");
  if (prev) {
    prev.addEventListener("click", () => {
      activePointIdx = Math.max(0, activePointIdx - 1);
      renderExamView(container);
      scrollPageTop();
    });
  }

  const next = container.querySelector("#btn-exam-next");
  if (next) {
    next.addEventListener("click", () => {
      activePointIdx = Math.min(currentExam.points.length - 1, activePointIdx + 1);
      renderExamView(container);
      scrollPageTop();
    });
  }
}
