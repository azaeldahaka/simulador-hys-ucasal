/**
 * Helpers compartidos para tarjetas V/F Capcioso y Definiciones Anti-Obvias.
 */
import { RADAR_META } from "../data/laws-radar.js";

export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Devuelve una copia de la pregunta de Definición con sus 4 opciones barajadas.
 */
export function prepareShuffledDefinition(item) {
  const indexed = item.options.map((text, idx) => ({ text, isCorrect: idx === item.correctIndex }));
  const shuffled = shuffleArray(indexed);
  return {
    ...item,
    shuffledOptions: shuffled.map((o) => o.text),
    shuffledCorrectIndex: shuffled.findIndex((o) => o.isCorrect)
  };
}

export function renderCardMetaBadges(item) {
  const radarMeta = RADAR_META[item.radar || "red"];
  return `
    <div class="law-card-top" style="margin-bottom:12px">
      <div class="law-badges">
        <span class="badge ${radarMeta.badgeClass}">${radarMeta.label}</span>
        <span class="badge badge-unit">${item.unidad}</span>
      </div>
      <span class="badge badge-norma">${item.norma}</span>
    </div>
  `;
}

export function renderFilterHeader({ unitFilter, radarFilter, units = ["ALL", "U1", "U2", "U3", "U4", "U5", "U6", "U7"] }) {
  return `
    <div class="filter-bar" style="margin-bottom:8px">
      <button class="chip ${radarFilter === "ALL" ? "active" : ""}" data-qradar="ALL">Todo el Radar</button>
      <button class="chip ${radarFilter === "red" ? "active" : ""}" data-qradar="red">🔴 Fijas</button>
      <button class="chip ${radarFilter === "yellow" ? "active" : ""}" data-qradar="yellow">🟡 Probables</button>
      <button class="chip ${radarFilter === "white" ? "active" : ""}" data-qradar="white">⚪ Reconocer</button>
    </div>
    <div class="filter-bar">
      ${units.map((u) => `
        <button class="chip ${unitFilter === u ? "active" : ""}" data-qunit="${u}">
          ${u === "ALL" ? "Todas las Unidades" : u}
        </button>
      `).join("")}
    </div>
  `;
}
