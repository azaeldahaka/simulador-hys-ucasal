/**
 * Vista: Machete & Radar Normativo (Leyes, Artículos, Fórmulas y Tablas de Examen).
 */
import { appState } from "../core/state.js";
import { LAWS_CATALOG, FORMULA_CARDS, RADAR_META } from "../data/laws-radar.js";

let searchTerm = "";
let activeUnit = "ALL";
let activeSubTab = "laws"; // 'laws' | 'formulas' | 'tables'

function matchesLaw(law, radarFilter) {
  if (radarFilter !== "ALL" && law.radar !== radarFilter) return false;
  if (activeUnit !== "ALL" && !law.unidad.includes(activeUnit)) return false;
  if (!searchTerm.trim()) return true;
  const q = searchTerm.trim().toLowerCase();
  return [law.norma, law.articulo, law.titulo, law.resumen, law.trampa || "", law.examenes]
    .join(" ")
    .toLowerCase()
    .includes(q);
}

function renderLawsSection(radarFilter) {
  const filtered = LAWS_CATALOG.filter((l) => matchesLaw(l, radarFilter));
  const counts = {
    ALL: LAWS_CATALOG.length,
    red: LAWS_CATALOG.filter((l) => l.radar === "red").length,
    yellow: LAWS_CATALOG.filter((l) => l.radar === "yellow").length,
    white: LAWS_CATALOG.filter((l) => l.radar === "white").length
  };

  return `
    <div class="radar-toolbar">
      <input
        id="radar-search-input"
        class="search-input"
        type="search"
        placeholder="Buscar ley, artículo o tema (ej: 19.587, Art. 3, RAR, 84/12, IRAM)..."
        value="${searchTerm.replace(/"/g, "&quot;")}"
      />
      <div class="filter-bar" style="margin-bottom:0">
        <button class="chip ${radarFilter === "ALL" ? "active" : ""}" data-radar="ALL">Todas (${counts.ALL})</button>
        <button class="chip ${radarFilter === "red" ? "active" : ""}" data-radar="red">🔴 Fijas (${counts.red})</button>
        <button class="chip ${radarFilter === "yellow" ? "active" : ""}" data-radar="yellow">🟡 Probables (${counts.yellow})</button>
        <button class="chip ${radarFilter === "white" ? "active" : ""}" data-radar="white">⚪ Reconocer (${counts.white})</button>
      </div>
    </div>

    <div class="filter-bar">
      ${["ALL", "U1", "U2", "U3", "U4", "U5", "U6", "U7"].map((u) => `
        <button class="chip ${activeUnit === u ? "active" : ""}" data-unit="${u}">
          ${u === "ALL" ? "Todas las Unidades" : u}
        </button>
      `).join("")}
    </div>

    ${filtered.length === 0 ? `
      <div class="quiz-card">
        <p class="view-lead">No hay normas que coincidan con "${searchTerm}" en ese filtro.</p>
      </div>
    ` : `
      <div class="radar-grid">
        ${filtered.map((law) => {
          const meta = RADAR_META[law.radar];
          return `
            <article class="law-card">
              <div class="law-card-top">
                <div class="law-badges">
                  <span class="badge ${meta.badgeClass}">${meta.label}</span>
                  <span class="badge badge-unit">${law.unidad}</span>
                </div>
                <span class="badge badge-norma">${law.norma} • ${law.articulo}</span>
              </div>
              <h3 class="law-title">${law.titulo}</h3>
              <p class="law-summary">${law.resumen}</p>
              ${law.formulaHtml || ""}
              ${law.trampa ? `<div class="trap-box"><strong>⚠️ Trampa de Examen:</strong> ${law.trampa}</div>` : ""}
              <div class="law-meta"><strong>Dónde entró:</strong> ${law.examenes}</div>
            </article>
          `;
        }).join("")}
      </div>
    `}
  `;
}

function renderFormulasSection() {
  return `
    <div class="formulas-grid">
      ${FORMULA_CARDS.map((card) => `
        <article class="formula-card">
          <div class="law-card-top" style="margin-bottom:8px">
            <h3>${card.titulo}</h3>
            <span class="badge ${RADAR_META[card.radar].badgeClass}">${RADAR_META[card.radar].label}</span>
          </div>
          ${card.formulaHtml}
          <p class="formula-note">${card.nota}</p>
        </article>
      `).join("")}
    </div>
  `;
}

function renderTablesSection() {
  return `
    <div class="formulas-grid">
      <article class="formula-card">
        <h3>Dec. 1338/96 — Horas-Prof. Mensuales (Cat. B y C)</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Tramo TE</th><th>Cat. B (h/mes)</th><th>Cat. C (h/mes)</th></tr>
            </thead>
            <tbody>
              <tr><td>31 – 60</td><td>8 h</td><td>16 h</td></tr>
              <tr><td>61 – 100</td><td>16 h</td><td>28 h</td></tr>
              <tr><td>101 – 150</td><td>22 h</td><td>44 h</td></tr>
              <tr><td>151 – 250</td><td>30 h</td><td>60 h</td></tr>
            </tbody>
          </table>
        </div>
        <p class="formula-note">Técnico Auxiliar (Art. 13): <strong>150 a 450 TE</strong>. Horas-médico (Art. 7): <strong>151–300 TE → 5 h/sem</strong>; <strong>301–500 → 10 h/sem</strong>.</p>
      </article>

      <article class="formula-card">
        <h3>Matriz de Riesgo Oficial de Cátedra (P × G)</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>P \ G</th><th>A (Lig. dañino)</th><th>B (Dañino)</th><th>C (Extr. dañino)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1 — Rara vez</strong></td><td>No signif.</td><td>Poco signif.</td><td>Moderado</td></tr>
              <tr><td><strong>2 — Razonable</strong></td><td>Poco signif.</td><td>Moderado</td><td>Significativo</td></tr>
              <tr><td><strong>3 — Siempre</strong></td><td>Moderado</td><td>Significativo</td><td><strong>Intolerable</strong></td></tr>
            </tbody>
          </table>
        </div>
        <p class="formula-note">Jerarquía (1→5): 1) Eliminación · 2) Sustitución · 3) Ingeniería · 4) Administrativos · 5) EPP.</p>
      </article>

      <article class="formula-card">
        <h3>Potencial Extintor R3 (Anexo VII) y Colores IRAM 2183</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Carga de Fuego Q (R3)</th><th>Potencial Extintor</th><th>Regla Rápida</th></tr>
            </thead>
            <tbody>
              <tr><td>Hasta 15 kg/m²</td><td><strong>1A : 4B</strong></td><td rowspan="4">1 matafuego cada 200 m² · Máx. 20 m (A) / 15 m (B)</td></tr>
              <tr><td>16 a 30 kg/m²</td><td><strong>2A : 6B</strong></td></tr>
              <tr><td>31 a 60 kg/m²</td><td><strong>3A : 8B</strong></td></tr>
              <tr><td>61 a 100 kg/m²</td><td><strong>6A : 10B</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Conductor 3F+N</th><th>Color IRAM 2183</th><th>Trampa típica</th></tr>
            </thead>
            <tbody>
              <tr><td>L1 / L2 / L3</td><td><span class="swatch" style="background:#7c2d12"></span>Marrón · <span class="swatch" style="background:#111827"></span>Negro · <span class="swatch" style="background:#dc2626"></span>Rojo</td><td>Poner L3 gris (MAL)</td></tr>
              <tr><td>Neutro (N)</td><td><span class="swatch" style="background:#38bdf8"></span>Celeste</td><td>Poner N negro (MAL)</td></tr>
              <tr><td>Tierra (PE)</td><td><span class="swatch" style="background:linear-gradient(90deg,#16a34a 50%,#facc15 50%)"></span>Verde-Amarillo</td><td>Poner PE azul o cortarlo en TG</td></tr>
            </tbody>
          </table>
        </div>
      </article>

      <article class="formula-card">
        <h3>Ventilación (Art. 66) y Distancias Res. SRT 311/03</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Cubaje (m³/p)</th><th>Sedentaria (m³/h·p)</th><th>Moderada (m³/h·p)</th></tr>
            </thead>
            <tbody>
              <tr><td>3</td><td>43</td><td>65</td></tr>
              <tr><td>6</td><td>29</td><td>43</td></tr>
              <tr><td>9</td><td>21</td><td>31</td></tr>
              <tr><td>12</td><td>15</td><td>23</td></tr>
              <tr><td>15</td><td>12</td><td>18</td></tr>
            </tbody>
          </table>
        </div>
        <p class="formula-note"><strong>Res. 311/03 (Distancias mínimas):</strong> ≤ 50 V ninguna · 50 V–1 kV: 0,80 m · 1–33 kV: 0,80 m · 33–66 kV: 0,90 m · 66–132 kV: 1,50 m · 150–220 kV: 2,10 m.</p>
      </article>
    </div>
  `;
}

export function renderRadarView(container) {
  const radarFilter = appState.settings.radarFilter || "ALL";

  container.innerHTML = `
    <section class="view-wrapper animate-fade-in">
      <div class="view-header">
        <div>
          <h2 class="view-title">Apuntes: Normas, Fórmulas y Tablas</h2>
          <p class="view-lead">Todas las leyes, artículos, decretos y resoluciones filtrables por prioridad real de examen (🔴 Entra siempre · 🟡 Probable · ⚪ Reconocer).</p>
        </div>
      </div>

      <div class="filter-bar">
        <button class="chip ${activeSubTab === "laws" ? "active" : ""}" data-subtab="laws">⚖️ Leyes y Artículos</button>
        <button class="chip ${activeSubTab === "formulas" ? "active" : ""}" data-subtab="formulas">📐 Fórmulas Escritas</button>
        <button class="chip ${activeSubTab === "tables" ? "active" : ""}" data-subtab="tables">📊 Tablas de Examen</button>
      </div>

      <div id="radar-subcontent">
        ${activeSubTab === "laws" ? renderLawsSection(radarFilter) : ""}
        ${activeSubTab === "formulas" ? renderFormulasSection() : ""}
        ${activeSubTab === "tables" ? renderTablesSection() : ""}
      </div>
    </section>
  `;

  container.querySelectorAll("[data-subtab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSubTab = btn.dataset.subtab;
      renderRadarView(container);
    });
  });

  const searchInput = container.querySelector("#radar-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchTerm = e.target.value;
      const pos = searchInput.selectionStart;
      renderRadarView(container);
      const nextInput = container.querySelector("#radar-search-input");
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(pos, pos);
      }
    });
  }

  container.querySelectorAll("[data-radar]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.updateSettings({ radarFilter: btn.dataset.radar });
    });
  });

  container.querySelectorAll("[data-unit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeUnit = btn.dataset.unit;
      renderRadarView(container);
    });
  });
}
