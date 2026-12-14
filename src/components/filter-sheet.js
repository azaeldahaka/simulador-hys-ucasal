/**
 * Patrón E-Commerce de Filtros Mobile-First:
 *  - Toolbar compacta de 1 sola línea: [🎛️ Filtros (N)] + chips removibles de filtros activos + acción derecha.
 *  - Bottom Sheet deslizable para elegir Prioridad y Unidad sin robar alto de pantalla.
 */

const RADAR_LABELS = {
  ALL: "Todas las prioridades",
  red: "🔴 Fijas",
  yellow: "🟡 Probables",
  white: "⚪ Reconocer"
};

export function renderEcommerceFilterBar({
  radarFilter = "ALL",
  unitFilter = "ALL",
  rightActionHtml = ""
}) {
  const activeCount = (radarFilter !== "ALL" ? 1 : 0) + (unitFilter !== "ALL" ? 1 : 0);

  return `
    <div class="ecom-toolbar">
      <div class="ecom-toolbar-left">
        <button type="button" class="ecom-filter-trigger ${activeCount > 0 ? "has-active" : ""}" id="btn-open-filter-sheet">
          <span>🎛️ Filtros</span>
          ${activeCount > 0 ? `<span class="ecom-count-pill">${activeCount}</span>` : ""}
        </button>

        ${radarFilter !== "ALL" ? `
          <button type="button" class="ecom-active-chip" data-clear-filter="radar" title="Quitar filtro de prioridad">
            <span>${RADAR_LABELS[radarFilter] || radarFilter}</span>
            <span aria-hidden="true">✕</span>
          </button>
        ` : ""}

        ${unitFilter !== "ALL" ? `
          <button type="button" class="ecom-active-chip" data-clear-filter="unit" title="Quitar filtro de unidad">
            <span>${unitFilter}</span>
            <span aria-hidden="true">✕</span>
          </button>
        ` : ""}
      </div>

      ${rightActionHtml ? `<div class="ecom-toolbar-right">${rightActionHtml}</div>` : ""}
    </div>
  `;
}

export function bindEcommerceFilterBar(container, {
  radarFilter,
  unitFilter,
  units = ["ALL", "U1", "U2", "U3", "U4", "U5", "U6", "U7"],
  countMatches,
  onApply
}) {
  const btnOpen = container.querySelector("#btn-open-filter-sheet");
  if (btnOpen) {
    btnOpen.addEventListener("click", () => {
      openFilterBottomSheet({
        initialRadar: radarFilter,
        initialUnit: unitFilter,
        units,
        countMatches,
        onApply
      });
    });
  }

  container.querySelectorAll("[data-clear-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const which = chip.dataset.clearFilter;
      onApply({
        radarFilter: which === "radar" ? "ALL" : radarFilter,
        unitFilter: which === "unit" ? "ALL" : unitFilter
      });
    });
  });
}

export function openFilterBottomSheet({
  initialRadar = "ALL",
  initialUnit = "ALL",
  units = ["ALL", "U1", "U2", "U3", "U4", "U5", "U6", "U7"],
  countMatches,
  onApply
}) {
  const modalContainer = document.getElementById("modal-container");
  if (!modalContainer) return;

  let draftRadar = initialRadar;
  let draftUnit = initialUnit;

  const renderSheet = () => {
    const matchCount = typeof countMatches === "function" ? countMatches(draftRadar, draftUnit) : null;
    const applyTxt = matchCount === null ? "Aplicar filtros" : `Ver ${matchCount} resultado${matchCount === 1 ? "" : "s"}`;

    modalContainer.innerHTML = `
      <div class="sheet-backdrop" id="filter-sheet-backdrop">
        <div class="bottom-sheet animate-sheet-up" role="dialog" aria-modal="true" aria-label="Filtrar contenido">
          <div class="sheet-handle" aria-hidden="true"></div>
          <div class="sheet-header">
            <h3>Filtrar por prioridad y unidad</h3>
            <button type="button" class="icon-btn" id="btn-close-sheet" aria-label="Cerrar">✕</button>
          </div>

          <div class="sheet-group">
            <div class="sheet-group-label">Prioridad de examen</div>
            <div class="sheet-chips-wrap">
              ${["ALL", "red", "yellow", "white"].map((r) => `
                <button type="button" class="chip ${draftRadar === r ? "active" : ""}" data-draft-radar="${r}">
                  ${r === "ALL" ? "Todas" : RADAR_LABELS[r]}
                </button>
              `).join("")}
            </div>
          </div>

          <div class="sheet-group">
            <div class="sheet-group-label">Unidad del programa</div>
            <div class="sheet-chips-wrap">
              ${units.map((u) => `
                <button type="button" class="chip ${draftUnit === u ? "active" : ""}" data-draft-unit="${u}">
                  ${u === "ALL" ? "Todas" : u}
                </button>
              `).join("")}
            </div>
          </div>

          <div class="sheet-footer">
            <button type="button" class="btn btn-secondary" id="btn-sheet-clear">Limpiar</button>
            <button type="button" class="btn btn-primary" id="btn-sheet-apply" style="flex:1">${applyTxt}</button>
          </div>
        </div>
      </div>
    `;

    const close = () => {
      modalContainer.innerHTML = "";
    };

    modalContainer.querySelector("#btn-close-sheet").addEventListener("click", close);
    modalContainer.querySelector("#filter-sheet-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "filter-sheet-backdrop") close();
    });

    modalContainer.querySelectorAll("[data-draft-radar]").forEach((b) => {
      b.addEventListener("click", () => {
        draftRadar = b.dataset.draftRadar;
        renderSheet();
      });
    });

    modalContainer.querySelectorAll("[data-draft-unit]").forEach((b) => {
      b.addEventListener("click", () => {
        draftUnit = b.dataset.draftUnit;
        renderSheet();
      });
    });

    modalContainer.querySelector("#btn-sheet-clear").addEventListener("click", () => {
      draftRadar = "ALL";
      draftUnit = "ALL";
      renderSheet();
    });

    modalContainer.querySelector("#btn-sheet-apply").addEventListener("click", () => {
      close();
      onApply({ radarFilter: draftRadar, unitFilter: draftUnit });
    });
  };

  renderSheet();
}
