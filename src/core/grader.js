/**
 * Motor compartido de evaluación numérica, matrices, checklists y puntaje de examen (corte 60/100).
 */

export const EXAM_PASS_SCORE = 60;

/**
 * Convierte texto de usuario (acepta coma o punto decimal) a número finito o null.
 */
export function parseLocaleNumber(rawValue) {
  if (typeof rawValue === "number") {
    return Number.isFinite(rawValue) ? rawValue : null;
  }
  if (typeof rawValue !== "string") return null;
  const cleaned = rawValue.trim().replace(/\s+/g, "").replace(",", ".");
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Evalúa un casillero numérico con tolerancia absoluta o porcentual.
 */
export function gradeNumericField(rawInput, expected, options = {}) {
  const { absTolerance = 0.05, relTolerance = 0.02, integerOnly = false } = options;
  const numeric = parseLocaleNumber(rawInput);

  if (numeric === null) {
    return { valid: false, correct: false, parsed: null, expected };
  }
  if (integerOnly) {
    const correct = Math.round(numeric) === Math.round(expected) && Math.abs(numeric - expected) < 0.001;
    return { valid: true, correct, parsed: numeric, expected };
  }

  const diff = Math.abs(numeric - expected);
  const allowed = Math.max(absTolerance, Math.abs(expected) * relTolerance);
  return {
    valid: true,
    correct: diff <= allowed,
    parsed: numeric,
    expected
  };
}

/**
 * Evalúa selección múltiple de medidas/soluciones (orden-independiente).
 */
export function gradeChecklist(selectedIds = [], requiredIds = [], forbiddenIds = []) {
  const selSet = new Set(selectedIds);
  const reqSet = new Set(requiredIds);
  const forbSet = new Set(forbiddenIds);

  let hits = 0;
  let falsePositives = 0;

  reqSet.forEach((id) => {
    if (selSet.has(id)) hits += 1;
  });
  selSet.forEach((id) => {
    if (forbSet.has(id) || !reqSet.has(id)) falsePositives += 1;
  });

  const totalReq = Math.max(1, reqSet.size);
  const rawRatio = Math.max(0, (hits - falsePositives * 0.5) / totalReq);

  return {
    exact: hits === reqSet.size && falsePositives === 0,
    hits,
    totalRequired: reqSet.size,
    falsePositives,
    ratio: Math.min(1, rawRatio)
  };
}

/**
 * Evalúa filas de matrices (ej. P, G, Nivel, Prioridad en Bloque B).
 */
export function gradeMatrixRows(userRows = [], expectedRows = []) {
  let fieldsTotal = 0;
  let fieldsOk = 0;
  const rowDetails = expectedRows.map((exp, idx) => {
    const user = userRows[idx] || {};
    const keys = Object.keys(exp);
    const matches = {};
    keys.forEach((k) => {
      fieldsTotal += 1;
      const ok = String(user[k] ?? "").trim().toUpperCase() === String(exp[k]).trim().toUpperCase();
      if (ok) fieldsOk += 1;
      matches[k] = ok;
    });
    return matches;
  });

  return {
    fieldsOk,
    fieldsTotal,
    ratio: fieldsTotal > 0 ? fieldsOk / fieldsTotal : 0,
    rowDetails
  };
}

/**
 * Calcula puntaje final sobre 100 puntos y veredicto UCASAL (>= 60).
 */
export function computeExamScore(sections = []) {
  const maxPoints = sections.reduce((acc, s) => acc + (s.maxPoints || 0), 0);
  const earnedPoints = sections.reduce((acc, s) => acc + (s.earnedPoints || 0), 0);
  const normalized = maxPoints > 0 ? Math.round((earnedPoints / maxPoints) * 1000) / 10 : 0;

  return {
    earnedPoints: Math.round(earnedPoints * 10) / 10,
    maxPoints,
    percentage: normalized,
    passed: normalized >= EXAM_PASS_SCORE
  };
}
