/**
 * Renderizador SVG Dinámico de Tablero Trifásico 3F + N (380/220 V).
 * Dibuja colores reales IRAM 2183, orden de llaves, polos, calibres y recorrido de PE.
 */

export function renderElectricSvg(diagram) {
  const { order, devices, wires, peSwitched } = diagram;
  const xSlots = [170, 360, 550];
  const busY = { L1: 44, L2: 68, L3: 92, N: 116 };

  const pePath = peSwitched
    ? `M 35 162 L ${xSlots[0] - 42} 162 L ${xSlots[0] - 42} 138 L ${xSlots[0] + 42} 138 L ${xSlots[0] + 42} 162 L 690 162`
    : `M 35 162 L 690 162`;

  return `
    <div class="svg-panel">
      <svg viewBox="0 0 740 230" class="elec-svg" role="img" aria-label="Esquema trifásico 3F + N">
        <rect x="4" y="4" width="732" height="222" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.5" />

        <!-- Etiquetas de conductores -->
        <text x="16" y="48" fill="#cbd5e1" font-size="12" font-weight="700">L1</text>
        <text x="16" y="72" fill="#cbd5e1" font-size="12" font-weight="700">L2</text>
        <text x="16" y="96" fill="#cbd5e1" font-size="12" font-weight="700">L3</text>
        <text x="16" y="120" fill="#cbd5e1" font-size="12" font-weight="700">N</text>
        <text x="16" y="166" fill="#86efac" font-size="12" font-weight="700">PE</text>

        <!-- Líneas L1, L2, L3, N -->
        <line x1="42" y1="${busY.L1}" x2="680" y2="${busY.L1}" stroke="${wires.L1.hex}" stroke-width="4" />
        <line x1="42" y1="${busY.L2}" x2="680" y2="${busY.L2}" stroke="${wires.L2.hex}" stroke-width="4" />
        <line x1="42" y1="${busY.L3}" x2="680" y2="${busY.L3}" stroke="${wires.L3.hex}" stroke-width="4" />
        <line x1="42" y1="${busY.N}" x2="680" y2="${busY.N}" stroke="${wires.N.hex}" stroke-width="4" />

        <!-- Línea PE (verde-amarillo o color sembrado) -->
        <path d="${pePath}" fill="none" stroke="${wires.PE.hex}" stroke-width="4" stroke-dasharray="10 6" />
        ${peSwitched ? `<text x="${xSlots[0]}" y="154" text-anchor="middle" fill="#fca5a5" font-size="10" font-weight="700">PE pasa por llave</text>` : ""}

        <!-- Módulos de protección en el orden exacto de la instancia -->
        ${order.map((code, idx) => {
          const dev = devices[code];
          const cx = xSlots[idx];
          const boxH = dev.poles === "4P" ? 102 : 78;
          const warnStroke = dev.poles === "3P" ? "#f59e0b" : "#38bdf8";
          return `
            <g transform="translate(${cx - 56}, 30)">
              <rect width="112" height="${boxH}" rx="8" fill="#1e293b" stroke="${warnStroke}" stroke-width="2" />
              <text x="56" y="22" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">${dev.code} (${dev.poles})</text>
              <text x="56" y="40" text-anchor="middle" fill="#94a3b8" font-size="11">${dev.name}</text>
              <text x="56" y="59" text-anchor="middle" fill="#34d399" font-size="13" font-weight="700">${dev.amp}</text>
              ${dev.extra ? `<text x="56" y="76" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">${dev.extra}</text>` : ""}
            </g>
          `;
        }).join("")}

        <!-- Carga + Jabalina PAT -->
        <rect x="656" y="38" width="66" height="88" rx="8" fill="#1f2937" stroke="#64748b" stroke-width="1.5" />
        <text x="689" y="84" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">CARGA</text>
        <text x="689" y="99" text-anchor="middle" fill="#94a3b8" font-size="10">380/220V</text>

        <!-- Símbolo Jabalina -->
        <line x1="690" y1="162" x2="690" y2="184" stroke="${wires.PE.hex}" stroke-width="3" />
        <line x1="674" y1="184" x2="706" y2="184" stroke="#86efac" stroke-width="2.5" />
        <line x1="680" y1="191" x2="700" y2="191" stroke="#86efac" stroke-width="2.5" />
        <line x1="685" y1="198" x2="695" y2="198" stroke="#86efac" stroke-width="2.5" />
        <text x="690" y="214" text-anchor="middle" fill="#86efac" font-size="10" font-weight="700">PAT / Masa</text>

        <!-- Leyenda de colores abajo -->
        <text x="20" y="206" fill="#94a3b8" font-size="11">
          Colores: L1=${wires.L1.colorName} · L2=${wires.L2.colorName} · L3=${wires.L3.colorName} · N=${wires.N.colorName} · PE=${wires.PE.colorName}
        </text>
      </svg>
    </div>
  `;
}
