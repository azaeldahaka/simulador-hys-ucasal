/**
 * Helpers tipográficos para renderizar fórmulas matemáticas limpias (100% offline).
 */

export function frac(numerator, denominator) {
  return `<span class="mfrac"><span class="mnum">${numerator}</span><span class="mden">${denominator}</span></span>`;
}

export function sym(base, sub = "", sup = "") {
  const s = sub ? `<sub>${sub}</sub>` : "";
  const p = sup ? `<sup>${sup}</sup>` : "";
  return `<span class="mvar">${base}</span>${s}${p}`;
}

export function txtSym(base, sub = "", sup = "") {
  const s = sub ? `<sub>${sub}</sub>` : "";
  const p = sup ? `<sup>${sup}</sup>` : "";
  return `${base}${s}${p}`;
}

export function ceilBox(inner) {
  return `<span class="mceil">&#8968; ${inner} &#8969;</span>`;
}

export function mathBlock(exprHtml) {
  return `<div class="math-block">${exprHtml}</div>`;
}

export function mathInline(exprHtml) {
  return `<span class="math-inline">${exprHtml}</span>`;
}
