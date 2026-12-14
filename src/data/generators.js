/**
 * Motor Paramétrico de Ejercicios Prácticos — HyS UCASAL (Unidades I a VI).
 * Cada generador devuelve un objeto uniforme consumible tanto por DrillsView como por ExamView.
 */
import { frac, sym, ceilBox, mathBlock, mathInline } from "../core/math.js";

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function sample(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

/* ============================================================================
 * 1. TRABAJADORES EQUIVALENTES (Dec. 1338/96 — Unidad I)
 * ========================================================================== */
const HOURS_TABLE_1338 = [
  { min: 1, max: 30, B: 0, C: 0 },
  { min: 31, max: 60, B: 8, C: 16 },
  { min: 61, max: 100, B: 16, C: 28 },
  { min: 101, max: 150, B: 22, C: 44 },
  { min: 151, max: 250, B: 30, C: 60 },
  { min: 251, max: 350, B: 45, C: 80 }
];

function lookupHours1338(te, cat) {
  const row = HOURS_TABLE_1338.find((r) => te >= r.min && te <= r.max);
  return row ? row[cat] : 0;
}

export function genTE() {
  const cat = sample(["B", "C"]);
  const nProd = randInt(40, 175);
  const nAdm = randInt(3, 25) * 2; // Siempre par para evitar .5 en TE
  const contratistas = sample([0, 5, 8, 12]);
  const te = nProd + 0.5 * nAdm;
  const horas = lookupHours1338(te, cat);
  const aux = te >= 150 && te <= 450 ? "Sí" : "No";

  const addAdm = sample([6, 10, 12, 16]);
  const teNuevo = nProd + 0.5 * (nAdm + addAdm);
  const horasNuevo = lookupHours1338(teNuevo, cat);

  const contratTxt = contratistas > 0 ? `, más <strong>${contratistas} operarios contratistas</strong> de limpieza/mantenimiento` : "";

  return {
    id: `te-${Date.now()}-${randInt(10, 99)}`,
    kind: "numeric_fields",
    topicKey: "te",
    unidad: "U1",
    norma: "Dec. 1338/96 Art. 4–13",
    radar: "red",
    title: "Trabajadores Equivalentes (TE) y Horas Profesionales",
    statementHtml: `
      <p>Una empresa <strong>Categoría ${cat}</strong> cuenta con <strong>${nProd} trabajadores en producción</strong> y <strong>${nAdm} administrativos</strong>${contratTxt}.</p>
      <p style="margin-top:6px">1) Calculá los <strong>TE</strong>, las <strong>horas-profesional/mes</strong> y si corresponde <strong>Técnico Auxiliar</strong>.<br/>
      2) Luego indicá el nuevo <strong>TE</strong> y las nuevas <strong>horas/mes</strong> si se incorporan <strong>${addAdm} administrativos</strong> más.</p>
    `,
    hintTableHtml: `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Tramo TE</th><th>Cat. B (h/mes)</th><th>Cat. C (h/mes)</th></tr></thead>
          <tbody>
            <tr><td>31–60</td><td>8</td><td>16</td></tr>
            <tr><td>61–100</td><td>16</td><td>28</td></tr>
            <tr><td>101–150</td><td>22</td><td>44</td></tr>
            <tr><td>151–250</td><td>30</td><td>60</td></tr>
          </tbody>
        </table>
      </div>
    `,
    fields: [
      { key: "te", label: "TE inicial", unit: "TE", expected: te, integerOnly: true },
      { key: "horas", label: `Horas-prof./mes (Cat. ${cat})`, unit: "h/mes", expected: horas, integerOnly: true },
      { key: "teNuevo", label: `Nuevo TE (+${addAdm} adm.)`, unit: "TE", expected: teNuevo, integerOnly: true },
      { key: "horasNuevo", label: "Nuevas horas-prof./mes", unit: "h/mes", expected: horasNuevo, integerOnly: true }
    ],
    selects: [
      { key: "aux", label: "¿Corresponde Técnico Auxiliar inicial (150–450 TE)?", options: ["Sí", "No"], expected: aux }
    ],
    stepsHtml: [
      mathBlock(`${sym("TE", "inicial")} = ${nProd} + 0,50 &times; ${nAdm} = <strong>${te} TE</strong>`),
      contratistas > 0 ? `<p><strong>⚠️ Trampa:</strong> Los ${contratistas} contratistas externos NO se suman al plantel propio.</p>` : "",
      `<p>En <strong>Categoría ${cat}</strong>, ${te} TE corresponde a <strong>${horas} h/mes</strong>. Técnico Auxiliar (150–450 TE): <strong>${aux}</strong>.</p>`,
      mathBlock(`${sym("TE", "nuevo")} = ${nProd} + 0,50 &times; (${nAdm} + ${addAdm}) = <strong>${teNuevo} TE</strong> &rarr; <strong>${horasNuevo} h/mes</strong>`)
    ].filter(Boolean)
  };
}

/* ============================================================================
 * 2. MATRIZ P × G + JERARQUÍA + PASO C (Unidades I y II)
 * ========================================================================== */
const RISK_POOL = [
  {
    desc: "Caldera industrial sin válvula de seguridad con fuga diaria de vapor a alta presión",
    P: "3", G: "C", nivel: "Intolerable",
    solElim: "Reemplazar proceso térmico por sistema cerrado sin caldera abierta"
  },
  {
    desc: "Tableros 380 V sin disyuntor diferencial usados 1 vez por mes",
    P: "2", G: "C", nivel: "Significativo",
    solElim: "Instalar disyuntor diferencial 30 mA y puesta a tierra (Ingeniería)"
  },
  {
    desc: "Pasillo con luminarias quemadas que genera tropiezos semanales sin lesiones graves",
    P: "2", G: "B", nivel: "Moderado",
    solElim: "Reponer luminarias LED y despejar pasillo (Ingeniería + Orden)"
  },
  {
    desc: "Archivador administrativo con un cajón trabado de uso ocasional",
    P: "1", G: "A", nivel: "No significativo",
    solElim: "Reparar guía del cajón en mantenimiento programado"
  },
  {
    desc: "Sierra circular de uso diario sin resguardo protector; operarios limpian viruta con máquina en marcha",
    P: "3", G: "C", nivel: "Intolerable",
    solElim: "Colocar resguardo fijo con enclavamiento y exigir LOTO al limpiar"
  },
  {
    desc: "Estanterías de 3 m sin fijar al piso; personal trepa por los estantes varias veces por semana",
    P: "3", G: "B", nivel: "Significativo",
    solElim: "Anclar estanterías al piso y proveer escalera homologada"
  },
  {
    desc: "Cajón de herramientas desordenado en mesa secundaria usada rara vez",
    P: "1", G: "B", nivel: "Poco significativo",
    solElim: "Orden y limpieza periódica de puesto (5S)"
  }
];

const LEVEL_RANK = {
  "Intolerable": 5,
  "Significativo": 4,
  "Moderado": 3,
  "Poco significativo": 2,
  "No significativo": 1
};

const STEP_C_CASES = [
  {
    story: "En obra cae un martillo desde un andamio de 5 m sin rodapié a centímetros de un ayudante, <strong>sin tocarlo ni lastimarlo</strong>.",
    evento: "Incidente",
    axioma: "3° Axioma (suma de incidentes desencadena accidente)",
    acto: "Trabajar sin asegurar herramientas en altura",
    condicion: "Andamio sin rodapié reglamentario (15 cm)",
    causaBasica: "Factor del Trabajo (falla de control/supervisión e instalación)",
    explicacion: "Al no haber lesión NO es accidente según la cátedra sino <strong>Incidente</strong>. Ilustra el 3° Axioma (Pirámide de Bird) y exige control de ingeniería (rodapié de 15 cm)."
  },
  {
    story: "Un operario entra a cabina de pintura sin máscara respiratoria porque la empresa compró filtros que <strong>no encastraban</strong> en las máscaras viejas; a los 10 minutos sufre mareos y desmayo.",
    evento: "Accidente",
    axioma: "5° Axioma (la lesión/gravedad es lo imprevisible) + 2° (multicausal)",
    acto: "Ingresar a zona contaminada sin protección respiratoria",
    condicion: "Ausencia de filtros compatibles disponibles en el puesto",
    causaBasica: "Factor del Trabajo (gestión de compras inadecuada)",
    explicacion: "Hay daño súbito a la salud/lesión → es <strong>Accidente de Trabajo</strong>. El acto inmediato fue entrar sin máscara, la condición fue no tener filtros compatibles y la causa raíz es Factor del Trabajo (compras sin especificación técnica)."
  },
  {
    story: "Técnico de redes sube con escalera de aluminio cerca de cables de 220 V expuestos sin calzado dieléctrico porque su jefe exigió 'terminar antes del mediodía', y sufre descarga eléctrica en el brazo.",
    evento: "Accidente",
    axioma: "2° Axioma (todo accidente es multicausal)",
    acto: "Usar escalera metálica cerca de tensión sin EPP dieléctrico",
    condicion: "Cables de 220 V expuestos sin aislación ni corte",
    causaBasica: "Factor del Trabajo (presión de ritmo/tiempos del jefe)",
    explicacion: "Hubo descarga con lesión → <strong>Accidente</strong>. Aunque el operario cometió un acto inseguro, la causa básica de origen incluye la presión organizacional (Factor del Trabajo) y la condición insegura del cable expuesto."
  }
];

export function genMatrizPG() {
  // Seleccionar 4 riesgos con niveles distintos para orden único claro #1 al #4
  const grouped = [
    sample(RISK_POOL.filter((r) => r.nivel === "Intolerable")),
    sample(RISK_POOL.filter((r) => r.nivel === "Significativo")),
    sample(RISK_POOL.filter((r) => r.nivel === "Moderado")),
    sample(RISK_POOL.filter((r) => r.nivel === "No significativo" || r.nivel === "Poco significativo"))
  ];
  const rows = shuffle(grouped);
  const sortedByRank = [...rows].sort((a, b) => LEVEL_RANK[b.nivel] - LEVEL_RANK[a.nivel]);
  const rowsExpected = rows.map((r) => ({
    P: r.P,
    G: r.G,
    nivel: r.nivel,
    prioridad: String(sortedByRank.indexOf(r) + 1)
  }));

  const stepC = sample(STEP_C_CASES);
  const prio1 = sortedByRank[0];

  const allControls = [
    { id: "c1", text: "1° Eliminación / 2° Sustitución: eliminar el peligro de raíz o reemplazar equipo/proceso" },
    { id: "c2", text: "3° Control de Ingeniería: resguardo físico, enclavamiento, válvula o disyuntor + PAT" },
    { id: "c3", text: "4° Control Administrativo: procedimiento LOTO, permiso de trabajo y capacitación" },
    { id: "c4", text: "5° EPP únicamente sin corregir la máquina ni aislar el peligro" },
    { id: "c5", text: "Postergar la reparación hasta el próximo mes porque es tarea rutinaria" }
  ];

  return {
    id: `matriz-${Date.now()}-${randInt(10, 99)}`,
    kind: "matrix_case",
    topicKey: "matriz",
    unidad: "U1–U2",
    norma: "Matriz P × G · Jerarquía · Paso C",
    radar: "red",
    title: "Evaluación de Riesgos (P × G), Prioridad y Paso C",
    statementHtml: `
      <p><strong>Parte A y B:</strong> Evaluá cada situación según la Matriz Oficial (<strong>P: 1–3</strong> × <strong>G: A–C</strong>), indicá su Nivel y ordená la prioridad de intervención del <strong>#1</strong> (más urgente) al <strong>#4</strong>.</p>
      <p style="margin-top:6px"><strong>Parte C (Caso Integrador):</strong> ${stepC.story}</p>
    `,
    matrixRows: rows.map((r, idx) => ({ idx, desc: r.desc })),
    expectedMatrixRows: rowsExpected,
    prio1Desc: prio1.desc,
    checklistPrompt: `Marcá las medidas válidas para el riesgo prioritario #1 (siguiendo la Jerarquía de Controles, NO solo EPP):`,
    checklistOptions: shuffle(allControls),
    checklistRequired: ["c1", "c2", "c3"],
    checklistForbidden: ["c4", "c5"],
    selects: [
      {
        key: "evento",
        label: "Paso C — Clasificación del suceso:",
        options: ["Accidente", "Incidente"],
        expected: stepC.evento
      },
      {
        key: "axioma",
        label: "Paso C — Axioma principal ilustrado:",
        options: [
          "3° Axioma (suma de incidentes desencadena accidente)",
          "5° Axioma (la lesión/gravedad es lo imprevisible) + 2° (multicausal)",
          "2° Axioma (todo accidente es multicausal)"
        ],
        expected: stepC.axioma
      },
      {
        key: "causaBasica",
        label: "Paso C — Causa Básica dominante:",
        options: [
          stepC.causaBasica,
          "Factor Personal exclusivo (mala intención del trabajador)",
          "Fuerza mayor inevitable sin fallas de control"
        ].filter((v, i, a) => a.indexOf(v) === i),
        expected: stepC.causaBasica
      }
    ],
    stepsHtml: [
      `<p><strong>Orden correcto (#1 → #4):</strong><br/>` +
        rows.map((r, i) => `• Ítem ${i + 1}: <strong>${r.P}${r.G} (${r.nivel})</strong> → Prioridad <strong>#${rowsExpected[i].prioridad}</strong>`).join("<br/>") +
        `</p>`,
      `<p><strong>Prioridad #1 (${prio1.nivel}):</strong> ${prio1.solElim}. Recordá que Intolerable exige detener la tarea de inmediato.</p>`,
      `<p><strong>Paso C:</strong> ${stepC.explicacion}<br/><em>Acto inseguro:</em> ${stepC.acto}. <em>Condición:</em> ${stepC.condicion}.</p>`
    ]
  };
}

/* ============================================================================
 * 3. ILUMINACIÓN Res. SRT 84/12 (Unidad III)
 * ========================================================================== */
export function genIluminacion() {
  const configs = [
    { L: 10, A: 6, hLum: 2.5, eReq: 500, mode: "pass" },
    { L: 16, A: 10, hLum: 3.0, eReq: 300, mode: "fail_both" },
    { L: 8, A: 8, hLum: 2.0, eReq: 400, mode: "pass" },
    { L: 12, A: 6, hLum: 2.4, eReq: 200, mode: "fail_nmin", ceilingTrap: true },
    { L: 20, A: 10, hLum: 4.0, eReq: 500, mode: "fail_unif_only" }
  ];
  const cfg = sample(configs);
  const { L, A, hLum, eReq, mode, ceilingTrap } = cfg;

  const x = round2((L * A) / (hLum * (L + A)));
  const nMin = Math.pow(Math.round(x) + 2, 2);
  const nMed = mode === "fail_nmin" ? 9 : nMin;

  let points = [];
  if (mode === "pass") {
    points = Array.from({ length: nMed }, (_, i) => eReq + ((i % 5) - 2) * 15);
  } else if (mode === "fail_both") {
    points = Array.from({ length: nMed }, (_, i) => (i === 3 ? Math.round(eReq * 0.4) : eReq - 10 + (i % 4) * 10));
  } else if (mode === "fail_nmin") {
    points = Array.from({ length: nMed }, (_, i) => eReq + (i % 3) * 10);
  } else {
    // Media >= eReq, pero 1 punto muy bajo que rompe uniformidad
    points = Array.from({ length: nMed }, (_, i) => (i === 4 ? Math.round(eReq * 0.35) : eReq + 45));
  }

  const sumE = points.reduce((a, b) => a + b, 0);
  const eMedia = round2(sumE / nMed);
  const eMin = Math.min(...points);
  const eMitad = round2(eMedia / 2);

  const sufOk = nMed >= nMin;
  const medOk = eMedia >= eReq;
  const unifOk = eMin >= eMitad;

  const requiredSolutions = [];
  const forbiddenSolutions = [];
  if (!sufOk) requiredSolutions.push("sol_nmin");
  else forbiddenSolutions.push("sol_nmin");
  if (!medOk) requiredSolutions.push("sol_media");
  else forbiddenSolutions.push("sol_media");
  if (!unifOk) requiredSolutions.push("sol_unif");
  else forbiddenSolutions.push("sol_unif");
  if (sufOk && medOk && unifOk) {
    requiredSolutions.push("sol_ok");
  } else {
    forbiddenSolutions.push("sol_ok");
  }

  const hStatement = ceilingTrap
    ? `altura total de techo <strong>${round2(hLum + 0.8)} m</strong> (plano de trabajo estándar 0,80 m)`
    : `altura de montaje sobre plano de trabajo <strong>h<sub>lum</sub> = ${hLum} m</strong>`;

  return {
    id: `ilum-${Date.now()}-${randInt(10, 99)}`,
    kind: "numeric_fields",
    topicKey: "iluminacion",
    unidad: "U3",
    norma: "Res. SRT 84/12 · Dec. 351/79",
    radar: "red",
    title: "Relevamiento de Iluminación y Readecuación (Res. SRT 84/12)",
    statementHtml: `
      <p>Local de <strong>${L} m &times; ${A} m</strong>, ${hStatement}, exigencia legal <strong>E<sub>req</sub> = ${eReq} lx</strong>.</p>
      <p style="margin-top:6px">Se registraron <strong>${nMed} mediciones</strong> [lx]:<br/>
      <code style="display:inline-block;margin-top:4px;padding:6px 8px;background:#0f172a;border-radius:6px;font-size:12.5px">[${points.join(", ")}]</code></p>
    `,
    fields: [
      { key: "hLum", label: `Altura útil (${mathInline(sym("h", "lum"))})`, unit: "m", expected: hLum, absTolerance: 0.05 },
      { key: "x", label: `Índice del local (${mathInline(sym("x"))})`, unit: "", expected: x, absTolerance: 0.05 },
      { key: "nMin", label: `Puntos mínimos (${mathInline(sym("N", "mín"))})`, unit: "ptos", expected: nMin, integerOnly: true },
      { key: "nMed", label: `Puntos medidos (${mathInline(sym("N", "med"))})`, unit: "ptos", expected: nMed, integerOnly: true },
      { key: "eMedia", label: `Iluminancia media (${mathInline(sym("E", "med"))})`, unit: "lx", expected: eMedia, absTolerance: 0.6 },
      { key: "eMin", label: `Mínimo medido (${mathInline(sym("E", "mín"))})`, unit: "lx", expected: eMin, integerOnly: true },
      { key: "eMitad", label: `Umbral uniformidad (${mathInline(frac(sym("E", "med"), "2"))})`, unit: "lx", expected: eMitad, absTolerance: 0.4 }
    ],
    checklistPrompt: "Diagnóstico y soluciones técnicas de readecuación según los 3 controles:",
    checklistOptions: [
      { id: "sol_nmin", text: `Suficiencia FALLA (${mathInline(`${sym("N", "med")} &lt; ${sym("N", "mín")}`)}): completar grilla faltante y volver a medir` },
      { id: "sol_media", text: `Iluminancia media FALLA (${mathInline(`${sym("E", "med")} &lt; ${sym("E", "req")}`)}): pasar a LED de mayor flujo (lm), bajar ${mathInline(sym("h", "lum"))}, sumar luminarias o aclarar paredes` },
      { id: "sol_unif", text: `Uniformidad FALLA (${mathInline(`${sym("E", "mín")} &lt; ${frac(sym("E", "med"), "2")}`)}): redistribuir luminarias en grilla pareja en zonas oscuras` },
      { id: "sol_ok", text: "Cumple los 3 criterios (suficiencia, nivel medio y uniformidad): mantener plan de limpieza y mantenimiento" }
    ],
    checklistRequired: requiredSolutions,
    checklistForbidden: forbiddenSolutions,
    stepsHtml: [
      ceilingTrap ? `<p><strong>⚠️ Trampa altura techo:</strong> h<sub>lum</sub> = ${round2(hLum + 0.8)} &minus; 0,80 = <strong>${hLum} m</strong>.</p>` : "",
      mathBlock(`${sym("x")} = ${frac(`${L} &times; ${A}`, `${hLum} &times; (${L} + ${A})`)} = <strong>${x}</strong> &rarr; ${sym("N", "mín")} = (${Math.round(x)} + 2)<sup>2</sup> = <strong>${nMin}</strong>`),
      mathBlock(`${sym("E", "media")} = ${frac(sumE, nMed)} = <strong>${eMedia} lx</strong> (vs ${eReq} lx) &nbsp;|&nbsp; ${frac(sym("E", "media"), "2")} = <strong>${eMitad} lx</strong> (vs E<sub>mín</sub> = ${eMin} lx)`),
      `<p>Resultado: Suficiencia <strong>${sufOk ? "CUMPLE" : "FALLA"}</strong> · Media <strong>${medOk ? "CUMPLE" : "FALLA"}</strong> · Uniformidad <strong>${unifOk ? "CUMPLE" : "FALLA"}</strong>.</p>`
    ].filter(Boolean)
  };
}

/* ============================================================================
 * 4. RUIDO Res. SRT 85/12 + Res. 295/03 (Unidad V)
 * ========================================================================== */
const LIMIT_HOURS_BY_DB = { 80: 24, 82: 16, 85: 8, 88: 4, 91: 2, 94: 1 };

export function genRuido() {
  const variant = sample(["nsce", "sum", "protector"]);

  if (variant === "nsce") {
    const tramosPool = [
      [{ t: 4, db: 88 }, { t: 4, db: 82 }],
      [{ t: 2, db: 91 }, { t: 4, db: 85 }, { t: 2, db: 80 }],
      [{ t: 1, db: 94 }, { t: 3, db: 88 }, { t: 4, db: 80 }],
      [{ t: 2, db: 85 }, { t: 2, db: 88 }, { t: 4, db: 82 }]
    ];
    const tramos = sample(tramosPool);
    const totalT = 8;
    const sumEnergia = tramos.reduce((acc, tr) => acc + tr.t * Math.pow(10, 0.1 * tr.db), 0);
    const nsce = round2(10 * Math.log10(sumEnergia / totalT));
    const dosis = round2(tramos.reduce((acc, tr) => acc + tr.t / LIMIT_HOURS_BY_DB[tr.db], 0));
    const cumple = nsce <= 85.01 && dosis <= 1.001;

    return {
      id: `ruido-nsce-${Date.now()}-${randInt(10, 99)}`,
      kind: "numeric_fields",
      topicKey: "ruido",
      unidad: "U5",
      norma: "Res. SRT 85/12 · Res. 295/03 · Art. 87",
      radar: "red",
      title: "Ruido Laboral: NSCE y Dosis Diaria (8 horas)",
      statementHtml: `
        <p>En una jornada de <strong>8 horas</strong>, un operario se expone a:<br/>
        ${tramos.map((tr) => `&bull; <strong>${tr.t} h</strong> a <strong>${tr.db} dBA</strong> (límite T = ${LIMIT_HOURS_BY_DB[tr.db]} h)`).join("<br/>")}</p>
        <p style="margin-top:6px">Calculá el <strong>NSCE</strong>, la <strong>Dosis D</strong> y elegí las medidas correctas según el Art. 87.</p>
      `,
      fields: [
        { key: "nsce", label: "NSCE (8 h)", unit: "dBA", expected: nsce, absTolerance: 0.1 },
        { key: "dosis", label: "Dosis (D)", unit: "ratio", expected: dosis, absTolerance: 0.03 }
      ],
      selects: [
        {
          key: "cumple",
          label: "¿Cumple el límite legal de 85 dBA / D ≤ 1?",
          options: ["Sí, cumple", "No, supera el límite"],
          expected: cumple ? "Sí, cumple" : "No, supera el límite"
        }
      ],
      checklistPrompt: "Medidas prioritarias según Art. 87 Dec. 351/79:",
      checklistOptions: [
        { id: "r_ing", text: "1° Ingeniería (encerramiento acústico, silenciadores, mantenimiento de fuente)" },
        { id: "r_adm", text: "2° Administrativas (rotación de puestos / reducir tiempo en picos > 88 dBA)" },
        { id: "r_epp", text: "3° Protector auditivo solo como medida complementaria/transitoria y audiometrías" },
        { id: "r_solo_epp", text: "Entregar tapones auditivos como única medida permanente sin tratar la máquina" }
      ],
      checklistRequired: cumple ? ["r_adm"] : ["r_ing", "r_adm", "r_epp"],
      checklistForbidden: ["r_solo_epp"],
      stepsHtml: [
        mathBlock(`NSCE = 10 &middot; log<sub>10</sub>(${frac("1", "8")} (${tramos.map((tr) => `${tr.t}&middot;10<sup>${round2(0.1 * tr.db)}</sup>`).join(" + ")})) = <strong>${nsce} dBA</strong>`),
        mathBlock(`D = ${tramos.map((tr) => frac(tr.t, LIMIT_HOURS_BY_DB[tr.db])).join(" + ")} = <strong>${dosis}</strong> (${dosis <= 1 ? "&le; 1 Cumple" : "&gt; 1 Supera"})`)
      ]
    };
  }

  if (variant === "sum") {
    const sets = [
      [85, 85],
      [90, 90, 90],
      [88, 82, 70],
      [80, 82, 84, 86],
      [92, 87, 84, 72]
    ];
    const sources = sample(sets);
    const total = round2(10 * Math.log10(sources.reduce((acc, db) => acc + Math.pow(10, db / 10), 0)));

    return {
      id: `ruido-sum-${Date.now()}-${randInt(10, 99)}`,
      kind: "numeric_fields",
      topicKey: "ruido",
      unidad: "U5",
      norma: "Res. SRT 85/12 · Dec. 351/79 Anexo V",
      radar: "red",
      title: "Suma Simultánea de Fuentes Sonoras (8 horas)",
      statementHtml: `
        <p>Funcionan simultáneamente durante toda la jornada de 8 horas las siguientes fuentes:<br/>
        <strong>[${sources.map((s) => `${s} dBA`).join(" · ")}]</strong>.</p>
        <p style="margin-top:6px">Calculá el <strong>Nivel Sonoro Total (L<sub>total</sub>)</strong> y verificá si cumple con 85 dBA.</p>
      `,
      fields: [
        { key: "ltotal", label: `Nivel total (${mathInline(sym("L", "total"))})`, unit: "dBA", expected: total, absTolerance: 0.1 }
      ],
      selects: [
        {
          key: "cumple",
          label: "Dictamen frente a 85 dBA (8 h):",
          options: ["Cumple (≤ 85 dBA)", "Supera (> 85 dBA)"],
          expected: total <= 85 ? "Cumple (≤ 85 dBA)" : "Supera (> 85 dBA)"
        }
      ],
      stepsHtml: [
        mathBlock(`L<sub>total</sub> = 10 &middot; log<sub>10</sub>(${sources.map((db) => `10<sup>${round2(db / 10)}</sup>`).join(" + ")}) = <strong>${total} dBA</strong>`),
        `<p>Al superar 85 dBA corresponde aplicar <strong>controles de ingeniería</strong> (Art. 87), rotación y protección auditiva verificada.</p>`
      ]
    };
  }

  // Protector auditivo (Atenuación media - desviación estándar)
  const cases = [
    { freq: "1.000 Hz", media: 25.8, std: 5.7, env: 96 },
    { freq: "2.000 Hz", media: 34.2, std: 4.4, env: 102 },
    { freq: "500 Hz", media: 22.4, std: 3.9, env: 93 }
  ];
  const c = sample(cases);
  const protAsumida = round2(c.media - c.std);
  const nivelOido = round2(c.env - protAsumida);

  return {
    id: `ruido-prot-${Date.now()}-${randInt(10, 99)}`,
    kind: "numeric_fields",
    topicKey: "ruido",
    unidad: "U5",
    norma: "Res. SRT 295/03 · Protector Auditivo",
    radar: "red",
    title: "Cálculo de Protección Asumida del Protector Auditivo",
    statementHtml: `
      <p>En la banda de <strong>${c.freq}</strong> hay un nivel ambiental de <strong>${c.env} dB</strong>.<br/>
      El protector auditivo declara <strong>Atenuación Media = ${c.media} dB</strong> y <strong>Desviación Estándar = ${c.std} dB</strong>.</p>
    `,
    fields: [
      { key: "prot", label: "Protección Asumida (A − B)", unit: "dB", expected: protAsumida, absTolerance: 0.1 },
      { key: "oido", label: "Nivel que llega al oído", unit: "dB", expected: nivelOido, absTolerance: 0.1 }
    ],
    stepsHtml: [
      mathBlock(`Protección Asumida = ${c.media} &minus; ${c.std} = <strong>${protAsumida} dB</strong>`),
      mathBlock(`Nivel efectivo en oído = ${c.env} &minus; ${protAsumida} = <strong>${nivelOido} dB</strong>`)
    ]
  };
}

/* ============================================================================
 * 5. RIESGO ELÉCTRICO 3F + N CON SVG DINÁMICO (Unidad III)
 * ========================================================================== */
const ELEC_FAULT_CATALOG = [
  { id: "order", text: "Orden de protecciones incorrecto (debe ser TG → ID → TS)" },
  { id: "id_lt_tg", text: `Capacidad del diferencial insuficiente (${mathInline(`${sym("I", "n, ID")} &ge; ${sym("I", "n, TG")}`)})` },
  { id: "sens_high", text: "Sensibilidad del diferencial > 30 mA (no protege contra fibrilación)" },
  { id: "ts_ge_tg", text: `Sin selectividad en seccional (${mathInline(`${sym("I", "n, TS")} &lt; ${sym("I", "n, TG")}`)})` },
  { id: "poles_3p", text: "Llave 3P en circuito 3F+N (todas deben ser 4P para cortar el Neutro)" },
  { id: "pe_switched", text: "Conductor PE pasa por una llave (debe ir directo a Masa/Jabalina sin corte)" },
  { id: "colors", text: "Colores IRAM 2183 incorrectos (L1 marrón, L2 negro, L3 rojo, N celeste, PE verde-amarillo)" }
];

export function genElectrico3FN() {
  const tgAmp = sample([32, 40]);
  const allFaultIds = ELEC_FAULT_CATALOG.map((f) => f.id);
  const faultCount = randInt(0, 3);
  const activeFaults = new Set(shuffle(allFaultIds).slice(0, faultCount));

  // Construir parámetros consistentes con las fallas sembradas
  const order = activeFaults.has("order") ? ["ID", "TG", "TS"] : ["TG", "ID", "TS"];
  const idAmp = activeFaults.has("id_lt_tg") ? 25 : tgAmp === 32 ? 40 : 63;
  const sensMa = activeFaults.has("sens_high") ? 300 : 30;
  const tsAmp = activeFaults.has("ts_ge_tg") ? tgAmp + 8 : 16;

  const tgPoles = "4P";
  const idPoles = "4P";
  const tsPoles = activeFaults.has("poles_3p") ? "3P" : "4P";
  const peSwitched = activeFaults.has("pe_switched");

  const wires = {
    L1: { label: "L1", colorName: "Marrón", hex: "#92400e", wrong: false },
    L2: { label: "L2", colorName: "Negro", hex: "#111827", wrong: false },
    L3: activeFaults.has("colors")
      ? { label: "L3", colorName: "Gris (MAL)", hex: "#64748b", wrong: true }
      : { label: "L3", colorName: "Rojo", hex: "#dc2626", wrong: false },
    N: activeFaults.has("colors")
      ? { label: "N", colorName: "Negro (MAL)", hex: "#1f2937", wrong: true }
      : { label: "N", colorName: "Celeste", hex: "#38bdf8", wrong: false },
    PE: activeFaults.has("colors")
      ? { label: "PE", colorName: "Azul (MAL)", hex: "#2563eb", wrong: true }
      : { label: "PE", colorName: "Verde-Amarillo", hex: "#22c55e", wrong: false }
  };

  const devices = {
    TG: { code: "TG", name: "Térmica Gral.", poles: tgPoles, amp: `${tgAmp} A`, extra: "" },
    ID: { code: "ID", name: "Diferencial", poles: idPoles, amp: `${idAmp} A`, extra: `${sensMa} mA` },
    TS: { code: "TS", name: "Térmica Secc.", poles: tsPoles, amp: `${tsAmp} A`, extra: "" }
  };

  const isClean = activeFaults.size === 0;
  const options = [
    { id: "ok_clean", text: "Instalación CORRECTA: cumple los 4 filtros (orden, calibres/30 mA, 4P + PE directo, IRAM 2183)" },
    ...ELEC_FAULT_CATALOG
  ];

  const required = isClean ? ["ok_clean"] : [...activeFaults];
  const forbidden = isClean ? allFaultIds : ["ok_clean", ...allFaultIds.filter((f) => !activeFaults.has(f))];

  return {
    id: `elec-${Date.now()}-${randInt(10, 99)}`,
    kind: "electric_svg",
    topicKey: "electrico",
    unidad: "U3",
    norma: "Dec. 351/79 Anexo VI · IRAM 2183 · Res. 900/15",
    radar: "red",
    title: "Diagnóstico de Tablero Trifásico 3F + N (380/220 V)",
    statementHtml: `<p>Aplicá los <strong>4 filtros</strong> sobre el esquema de abajo (orden, calibres/sensibilidad, 4P + PE directo, y colores IRAM 2183) y marcá si está correcto o todos sus errores.</p>`,
    diagram: { order, devices, wires, peSwitched },
    checklistPrompt: "Diagnóstico del esquema:",
    checklistOptions: options,
    checklistRequired: required,
    checklistForbidden: forbidden,
    stepsHtml: isClean
      ? [`<p><strong>¡Esquema correcto!</strong> Cumple TG (${tgAmp} A, 4P) &rarr; ID (${idAmp} A, 30 mA, 4P) &rarr; TS (${tsAmp} A, 4P), PE verde-amarillo directo a Jabalina (&lt; 10 &Omega;) y colores IRAM 2183.</p>`]
      : [
          `<p><strong>Errores detectados (${activeFaults.size}):</strong><br/>` +
            ELEC_FAULT_CATALOG.filter((f) => activeFaults.has(f.id))
              .map((f) => `&bull; ${f.text}`)
              .join("<br/>") +
            `</p>`
        ]
  };
}

/* ============================================================================
 * 6. INCENDIOS Y EVACUACIÓN (Dec. 351/79 Anexo VII — Unidad IV)
 * ========================================================================== */
export function genIncendioYEvacuacion() {
  const sectorTypes = [
    { nombre: "Comercio R3", tipo: "comercio_r3", hidranteUmbral: 1000, cond: "E4 (> 1.000 m²)" },
    { nombre: "Depósito / Industria R3", tipo: "ind_r3", hidranteUmbral: 600, cond: "E3 (> 600 m²)" }
  ];
  const sec = sample(sectorTypes);
  const sup = sample([420, 650, 820, 1100, 1350]);
  const q = sample([14, 25, 45, 75]);

  let potencial = "1A : 4B";
  if (q > 60) potencial = "6A : 10B";
  else if (q > 30) potencial = "3A : 8B";
  else if (q > 15) potencial = "2A : 6B";

  const cantMatafuegos = Math.ceil(sup / 200);
  const llevaHidrante = sup > sec.hidranteUmbral ? "Sí" : "No";

  const tDet = sample([10, 15, 20]);
  const tAl = sample([5, 10]);
  const tReac = sample([20, 25, 30]);
  const D = sample([36, 48, 60, 72]);
  const V = sample([1.0, 1.2]);
  const tTotal = round2(tDet + tAl + tReac + D / V);

  return {
    id: `inc-${Date.now()}-${randInt(10, 99)}`,
    kind: "numeric_fields",
    topicKey: "incendio",
    unidad: "U4",
    norma: "Dec. 351/79 Cap. 18 y Anexo VII",
    radar: "red",
    title: "Protección contra Incendios y Tiempo de Evacuación",
    statementHtml: `
      <p>Sector de incendio <strong>${sec.nombre}</strong> de <strong>${sup} m²</strong> en planta baja, con carga de fuego <strong>Q = ${q} kg/m²</strong>.</p>
      <p style="margin-top:6px">Evacuación sin congestión: detección <strong>${tDet} s</strong>, alarma <strong>${tAl} s</strong>, reacción <strong>${tReac} s</strong>, recorrido máximo <strong>D = ${D} m</strong> a velocidad <strong>V = ${V} m/s</strong>.</p>
    `,
    fields: [
      { key: "cant", label: "Cantidad mínima de matafuegos", unit: "u.", expected: cantMatafuegos, integerOnly: true },
      { key: "tiempo", label: "Tiempo total de evacuación", unit: "s", expected: tTotal, absTolerance: 0.2 }
    ],
    selects: [
      {
        key: "potencial",
        label: "Potencial extintor mínimo (Riesgo 3):",
        options: ["1A : 4B", "2A : 6B", "3A : 8B", "6A : 10B"],
        expected: potencial
      },
      {
        key: "hidrante",
        label: "¿Exige Red de Hidrantes?",
        options: ["Sí", "No"],
        expected: llevaHidrante
      }
    ],
    stepsHtml: [
      mathBlock(`Matafuegos = ${ceilBox(frac(sup, "200"))} = <strong>${cantMatafuegos} unidades</strong> (dist. máx. 20 m A / 15 m B)`),
      `<p>Para <strong>R3</strong> con Q = ${q} kg/m² &rarr; Potencial: <strong>${potencial}</strong>. Red de hidrantes (${sec.cond}): <strong>${llevaHidrante}</strong>.</p>`,
      mathBlock(`T<sub>total</sub> = ${tDet} + ${tAl} + ${tReac} + ${frac(D, V)} = <strong>${tTotal} s</strong>`)
    ]
  };
}

/* ============================================================================
 * 7. VENTILACIÓN (Art. 66) y CARGA TÉRMICA TGBH (Unidades V y VI)
 * ========================================================================== */
const VENT_TABLE = [
  { cubaje: 3, caudal: 43 },
  { cubaje: 6, caudal: 29 },
  { cubaje: 9, caudal: 21 },
  { cubaje: 12, caudal: 15 },
  { cubaje: 15, caudal: 12 }
];

export function genVentilacionYTGBH() {
  const mode = sample(["vent", "tgbh"]);

  if (mode === "vent") {
    const row = sample(VENT_TABLE);
    const personas = sample([20, 30, 40, 50, 60]);
    const h = sample([3, 3.5, 4]);
    const V = personas * row.cubaje;
    const S = round2(V / h);

    return {
      id: `vent-${Date.now()}-${randInt(10, 99)}`,
      kind: "numeric_fields",
      topicKey: "vent_tgbh",
      unidad: "U6",
      norma: "Dec. 351/79 Cap. XI Art. 65–66",
      radar: "yellow",
      title: "Ventilación Mínima y Cubaje (Art. 66)",
      statementHtml: `
        <p>Oficina con actividad <strong>sedentaria</strong> para <strong>${personas} personas</strong>, altura <strong>h = ${h} m</strong> y caudal requerido de <strong>${row.caudal} m³/h&middot;persona</strong>.</p>
      `,
      hintTableHtml: `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Cubaje (m³/p)</th><th>3</th><th>6</th><th>9</th><th>12</th><th>15</th></tr></thead>
            <tbody><tr><td><strong>Sedentaria (m³/h·p)</strong></td><td>43</td><td>29</td><td>21</td><td>15</td><td>12</td></tr></tbody>
          </table>
        </div>
      `,
      fields: [
        { key: "cubaje", label: "Cubaje de tabla por persona", unit: "m³/p", expected: row.cubaje, integerOnly: true },
        { key: "volumen", label: "Volumen total requerido (V)", unit: "m³", expected: V, absTolerance: 0.2 },
        { key: "superficie", label: "Superficie mínima del local (S)", unit: "m²", expected: S, absTolerance: 0.2 }
      ],
      stepsHtml: [
        `<p>En Tabla Art. 66 (sedentaria), ${row.caudal} m³/h&middot;p corresponde a <strong>${row.cubaje} m³/persona</strong>.</p>`,
        mathBlock(`V = ${personas} &times; ${row.cubaje} = <strong>${V} m&sup3;</strong> &nbsp;&nbsp;|&nbsp;&nbsp; S = ${frac(V, h)} = <strong>${S} m&sup2;</strong>`)
      ]
    };
  }

  const conSol = Math.random() < 0.5;
  const tbh = randInt(22, 27);
  const tg = randInt(31, 41);
  const tbs = randInt(28, 36);
  const ropa = sample([
    { label: "Uniforme de verano (+0 °C)", add: 0 },
    { label: "Buzo de tela (+3,5 °C)", add: 3.5 },
    { label: "Doble capa de tela (+5 °C)", add: 5 }
  ]);

  const tgbhAmb = round2(conSol ? 0.7 * tbh + 0.2 * tg + 0.1 * tbs : 0.7 * tbh + 0.3 * tg);
  const tgbhCorr = round2(tgbhAmb + ropa.add);

  return {
    id: `tgbh-${Date.now()}-${randInt(10, 99)}`,
    kind: "numeric_fields",
    topicKey: "vent_tgbh",
    unidad: "U5",
    norma: "Res. MTEySS 295/03 Anexo III",
    radar: "red",
    title: "Carga Térmica Ambiental y Índice TGBH",
    statementHtml: `
      <p>Puesto en <strong>${conSol ? "exterior con carga solar" : "interior sin carga solar"}</strong>:
      T<sub>BH</sub> = <strong>${tbh} °C</strong>, T<sub>G</sub> = <strong>${tg} °C</strong>${conSol ? `, T<sub>BS</sub> = <strong>${tbs} °C</strong>` : ""}. Vestimenta: <strong>${ropa.label}</strong>.</p>
    `,
    fields: [
      { key: "tgbhAmb", label: "TGBH ambiental", unit: "°C", expected: tgbhAmb, absTolerance: 0.1 },
      { key: "tgbhCorr", label: "TGBH corregido (con ropa)", unit: "°C", expected: tgbhCorr, absTolerance: 0.1 }
    ],
    stepsHtml: [
      conSol
        ? mathBlock(`TGBH<sub>amb</sub> = 0,7(${tbh}) + 0,2(${tg}) + 0,1(${tbs}) = <strong>${tgbhAmb} &deg;C</strong>`)
        : mathBlock(`TGBH<sub>amb</sub> = 0,7(${tbh}) + 0,3(${tg}) = <strong>${tgbhAmb} &deg;C</strong>`),
      mathBlock(`TGBH<sub>corregido</sub> = ${tgbhAmb} + ${ropa.add} = <strong>${tgbhCorr} &deg;C</strong>`)
    ]
  };
}

export const GENERATOR_BY_TOPIC = {
  te: genTE,
  matriz: genMatrizPG,
  iluminacion: genIluminacion,
  ruido: genRuido,
  electrico: genElectrico3FN,
  incendio: genIncendioYEvacuacion,
  vent_tgbh: genVentilacionYTGBH
};
