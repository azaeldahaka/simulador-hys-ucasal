/**
 * Catálogo Normativo Completo + Fórmulas Oficiales (HyS UCASAL)
 * Etiquetas Radar:
 *  - 'red'    (🔴 Entró en examen real o Modelo 2026: se sabe sí o sí)
 *  - 'yellow' (🟡 Probable por programa / Oral / Vale: idea y número)
 *  - 'white'  (⚪ Solo reconocer en 1 línea: no memorizar detalle)
 */
import { frac, sym, ceilBox, mathBlock, mathInline } from "../core/math.js";

export const RADAR_META = {
  red: { label: "🔴 Entra siempre / Modelo", badgeClass: "badge-red" },
  yellow: { label: "🟡 Probable / Oral", badgeClass: "badge-yellow" },
  white: { label: "⚪ Solo reconocer", badgeClass: "badge-white" }
};

export const LAWS_CATALOG = [
  {
    id: "ley-19587-art3",
    norma: "Ley 19.587",
    articulo: "Art. 3",
    unidad: "U1",
    radar: "red",
    titulo: "Responsabilidad Solidaria con Contratistas",
    resumen: "Cuando el servicio se preste por terceros o contratistas dentro del establecimiento, el comitente principal sigue siendo solidariamente responsable por las condiciones de higiene y seguridad.",
    trampa: "La Cláusula de No Repetición NO libera al empleador principal de sus obligaciones del Art. 3.",
    examenes: "Final 2020 (V/F), Modelo 2026 (Punto 1d)"
  },
  {
    id: "ley-19587-art4",
    norma: "Ley 19.587",
    articulo: "Art. 4",
    unidad: "U1",
    radar: "red",
    titulo: "Objeto Exacto de la Ley de HyS (1972)",
    resumen: "Comprende las normas técnicas y medidas sanitarias para: (a) proteger la vida, preservar y mantener la integridad psicofísica de los trabajadores; (b) prevenir, reducir, eliminar o aislar los riesgos; (c) estimular y desarrollar una actitud positiva respecto de la prevención.",
    trampa: "Memorizar el orden exacto de los verbos: prevenir, reducir, eliminar o aislar. Recalificar al trabajador es de la Ley 24.557, NO de la 19.587.",
    examenes: "1er Parcial 2025"
  },
  {
    id: "ley-19587-art9-10",
    norma: "Ley 19.587",
    articulo: "Art. 9 y 10",
    unidad: "U1",
    radar: "yellow",
    titulo: "Obligaciones del Empleador (Art. 9) y del Trabajador (Art. 10)",
    resumen: "Art. 9 (Empleador): exámenes preocupacionales y periódicos, mantener máquinas/instalaciones seguras, proveer y mantener EPP, capacitar, denunciar AT/EP. Art. 10 (Trabajador): cumplir normas, usar y cuidar EPP, someterse a exámenes, cuidar avisos y carteles, asistir a capacitaciones en horario laboral.",
    trampa: "Los exámenes preocupacionales son del empleador (Art. 9); los periódicos de expuestos los realiza la ART.",
    examenes: "Programa Oficial / Parciales"
  },
  {
    id: "ley-19587-art6-7",
    norma: "Ley 19.587",
    articulo: "Art. 1, 2, 5–8, 11–13",
    unidad: "U1",
    radar: "white",
    titulo: "Estructura General de la Ley 19.587",
    resumen: "Art. 1 ámbito nacional con o sin fines de lucro; Art. 2 define establecimiento y puesto; Art. 5 métodos de ejecución; Art. 6 Higiene ambiental; Art. 7 Seguridad operativa; Art. 8 facultades; Art. 11–13 delega la reglamentación técnica en el Poder Ejecutivo (Dec. 351/79).",
    trampa: "No estudiar de memoria los artículos 1, 2, 5, 8 y 11–13: solo reconocer qué regula la Higiene (Art. 6) vs. Seguridad (Art. 7).",
    examenes: "Reconocimiento general"
  },
  {
    id: "ley-24557-lrt",
    norma: "Ley 24.557",
    articulo: "LRT (1995) — Objetivos, ART y SRT",
    unidad: "U1",
    radar: "red",
    titulo: "Ley de Riesgos del Trabajo: 4 Objetivos y Actores",
    resumen: "Objetivos: (1) Prevenir siniestralidad, (2) Reparar daños (prestaciones médicas y dinerarias), (3) Promover la recalificación y recolocación del trabajador damnificado, (4) Promover negociación colectiva. La SRT fiscaliza y la ART (privada con fines de lucro) cubre, asesora, realiza exámenes periódicos y denuncia incumplimientos ante la SRT.",
    trampa: "In itinere está cubierto salvo interrupción/alteración por causas ajenas. Están excluidos el dolo del trabajador, fuerza mayor extraña e incapacidades preexistentes acreditadas en el preocupacional.",
    examenes: "1er Parcial 2025, Modelo 2026 (Punto 1e)"
  },
  {
    id: "ley-24557-art39-5",
    norma: "Ley 24.557",
    articulo: "Art. 39 inc. 5",
    unidad: "U1",
    radar: "red",
    titulo: "Cláusula de No Repetición",
    resumen: "Compromiso contractual por el cual la ART de la contratista renuncia a ejercer la acción legal de repetición/recupero prevista en el Art. 39 inc. 5 contra el tercero comitente.",
    trampa: "La pide el comitente principal a la ART de la contratista. Jamás exime de cumplir HyS (Art. 3 Ley 19.587).",
    examenes: "Modelo 2026 (Punto 1d — pide el artículo exacto)"
  },
  {
    id: "dec-1338-96",
    norma: "Dec. 1338/96",
    articulo: "Art. 4–7, 12 y 13",
    unidad: "U1",
    radar: "red",
    titulo: "Servicios de Medicina e HyS — Trabajadores Equivalentes (TE)",
    resumen: "Calcula los TE del plantel propio según actividad (Cat. A, B o C) para asignar horas-profesional HyS mensuales (Art. 12), técnico auxiliar obligatorio entre 150 y 450 TE (Art. 13) y horas-médico semanales (Art. 7: 151–300 TE = 5 h/sem; 301–500 TE = 10 h/sem). Derogó Título II Cap. 2–4 y Título VIII Cap. 22 del Dec. 351/79.",
    formulaHtml: mathBlock(`${sym("TE")} = ${sym("N", "Prod")} + 0,50 &times; ${sym("N", "Adm")}`),
    trampa: "Trabajadores contratistas o tercerizados externos NO se suman al plantel propio. Ojo con 150 TE exactos: SÍ lleva técnico auxiliar (150–450).",
    examenes: "Modelo 2026 (Punto 1a y 1b)"
  },
  {
    id: "res-37-10-81-19",
    norma: "Res. SRT 37/10 · 46/18 · 81/19",
    articulo: "Exámenes Médicos y RAR / SVCC",
    unidad: "U1",
    radar: "red",
    titulo: "Relevamiento de Agentes de Riesgo (RAR) y Exámenes Periódicos",
    resumen: "El RAR es una declaración jurada anual del empleador (con HyS y Medicina del Trabajo) ante la ART informando la nómina de trabajadores expuestos (LTE) y códigos ESOP, para que la ART ejecute exámenes médicos periódicos obligatorios.",
    trampa: "Preocupacional = empleador (Art. 9 Ley 19.587). Periódico = ART (Res. 37/10).",
    examenes: "Modelo 2026 (Punto 1c), 1er Parcial 2024 y 2025"
  },
  {
    id: "dec-658-96",
    norma: "Dec. 658/96",
    articulo: "Listado Oficial EP",
    unidad: "U1",
    radar: "yellow",
    titulo: "Enfermedad Profesional y Comisión Médica",
    resumen: "Una EP es un daño lento y progresivo por exposición continua en el puesto, que integra el listado oficial (tríada: agente de riesgo, cuadro clínico y actividad). Si no figura, interviene la Comisión Médica (CM) y en apelación la Comisión Médica Central (CMC).",
    trampa: "Una quemadura o corte súbito es Accidente de Trabajo, nunca Enfermedad Profesional.",
    examenes: "1er Parcial 2024 y 2025"
  },
  {
    id: "leyes-ambientales-eia",
    norma: "Art. 41 CN · Leyes 25.675 / 24.051 / 25.612 / 25.916 / 7070",
    articulo: "Presupuestos Mínimos + EIA",
    unidad: "U1",
    radar: "yellow",
    titulo: "Legislación Ambiental y Evaluación de Impacto Ambiental (EIA)",
    resumen: "Art. 41 CN: derecho a ambiente sano y deber de recomponer. Ley 25.675 General del Ambiente (fija la EIA: identificar, predecir, evaluar y mitigar impactos previos a ejecutar). 24.051 Residuos Peligrosos; 25.612 Industriales; 25.916 RSU; 7070 Salta.",
    trampa: "Trampa Final 2020: una opción decía 'identificar, predecir, evacuar y mitigar' — es EVALUAR, nunca evacuar.",
    examenes: "Final 2020 + Oral Vale"
  },
  {
    id: "dec-351-79-supletorio",
    norma: "Dec. 351/79",
    articulo: "Reglamento General",
    unidad: "U1–U6",
    radar: "red",
    titulo: "Reglamento General de HyS (Aplicación Supletoria)",
    resumen: "Reglamenta técnicamente la Ley 19.587 para industria, comercio y servicios. Sus Anexos III (Químico), IV (Iluminación), V (Ruido — límite actualizado por Res. 295/03), VI (Eléctrico) y VII (Incendio y Evacuación) son núcleo fijo de examen.",
    trampa: "Ante vacíos en decretos sectoriales (construcción, agro, minería), rige supletoriamente el Dec. 351/79.",
    examenes: "Final 2020, Modelo 2026"
  },
  {
    id: "res-743-03",
    norma: "Res. SRT 743/03",
    articulo: "Accidentes Mayores",
    unidad: "U2",
    radar: "yellow",
    titulo: "Accidentes Industriales Mayores y Registro Nacional",
    resumen: "Suceso inesperado y súbito (emisión, incendio o explosión importante) con intervención de sustancias peligrosas del Anexo I que representa peligro grave dentro o fuera del establecimiento. Obliga inscripción vía ART en el Registro Nacional.",
    trampa: "No confundir con un accidente individual grave dentro de una máquina: exige sustancia peligrosa listada y potencial afectación masiva/ambiental.",
    examenes: "Programa Oficial (Unidad II)"
  },
  {
    id: "dec-351-anexo-vi-iram-2183",
    norma: "Dec. 351/79 Cap. 14 / Anexo VI · IRAM 2183 · Res. 900/15",
    articulo: "Riesgo Eléctrico y PAT",
    unidad: "U3",
    radar: "red",
    titulo: "Instalaciones 3F + N, Protecciones y 5 Reglas de Oro",
    resumen: "Orden obligatorio: Térmica General (TG) → Interruptor Diferencial (ID) → Térmica Seccional (TS). Todas de 4 Polos (corte omnipolar del Neutro). PE va directo a Masa/Jabalina (< 10 Ω, medido por Res. 900/15) sin pasar por llaves. Colores IRAM 2183: L1 marrón, L2 negro, L3 rojo, N celeste, PE verde-amarillo.",
    formulaHtml: mathBlock(`${sym("I", "n, ID")} &ge; ${sym("I", "n, TG")} &nbsp;|&nbsp; Sensibilidad &le; 30 mA &nbsp;|&nbsp; ${sym("I", "n, TS")} &lt; ${sym("I", "n, TG")} &nbsp;|&nbsp; ${sym("R", "PAT")} &lt; 10 &Omega;`),
    trampa: "El bloqueo con candado LOTO solo NO habilita a trabajar: hay que cumplir las 5 Reglas de Oro en orden (Consignación). La térmica protege cables; el diferencial protege personas.",
    examenes: "Final 2020, Modelo 2026 (Punto 5), Oral Dic 2025"
  },
  {
    id: "res-84-12-ilum",
    norma: "Res. SRT 84/12 · Dec. 351/79 Cap. XII / Anexo IV",
    articulo: "Iluminación y Art. 76",
    unidad: "U3",
    radar: "red",
    titulo: "Protocolo de Iluminación y Luces de Emergencia",
    resumen: `Calcula índice del local ${mathInline(sym("x"))}, número mínimo de puntos ${mathInline(sym("N", "mín"))} y verifica 3 condiciones: suficiencia (${mathInline(`${sym("N", "med")} &ge; ${sym("N", "mín")}`)}), nivel medio (${mathInline(`${sym("E", "media")} &ge; ${sym("E", "req")}`)}) y uniformidad (${mathInline(`${sym("E", "mín")} &ge; ${frac(sym("E", "media"), "2")}`)}). Emergencia (Art. 76): mínimo 30 lux medidos a 0,80 m del suelo.`,
    formulaHtml: mathBlock(`${sym("x")} = ${frac(`${sym("L")} &times; ${sym("A")}`, `${sym("h", "lum")} &times; (${sym("L")} + ${sym("A")})`)} &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("N", "mín")} = (round(${sym("x")}) + 2)<sup>2</sup> &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("E", "mín")} &ge; ${frac(sym("E", "media"), "2")}`),
    trampa: `Si dan altura total del techo y no del plano de trabajo, restar 0,80 m (${mathInline(`${sym("h", "lum")} = ${sym("h", "techo")} &minus; 0,80 m`)}). En uniformidad se compara ${mathInline(sym("E", "mín"))} contra ${mathInline(frac(sym("E", "media"), "2"))}, NO contra ${mathInline(frac(sym("E", "req"), "2"))}.`,
    examenes: "Modelo 2026 (Punto 3)"
  },
  {
    id: "iram-10005-2507",
    norma: "IRAM 10005 · IRAM 2507",
    articulo: "Colores de Seguridad y Cañerías",
    unidad: "U3",
    radar: "yellow",
    titulo: "Señalización Industrial y Código de Cañerías",
    resumen: "IRAM 10005: Rojo (prohibición / lucha contra incendios), Amarillo (precaución / advertencia), Verde (condición segura / salvamento), Azul (obligación). IRAM 2507: rojo (incendio), amarillo (gases/ácidos), verde (agua fría), naranja (vapor), gris/negro (aguas residuales), azul (aire comprimido).",
    trampa: "Azul = obligación (ej. usar casco), NO condición segura (que es Verde).",
    examenes: "Final escrito / Oral Vale"
  },
  {
    id: "res-801-15-quimico",
    norma: "Dec. 351/79 Anexo III · Res. 295/03 · Res. SRT 801/15",
    articulo: "Riesgo Químico y SGA",
    unidad: "U4",
    radar: "yellow",
    titulo: "Valores CMP y Sistema Globalmente Armonizado (SGA)",
    resumen: "CMP (concentración máxima permisible ponderada en 8 h/40 h sem), CMP-CPT (cortos períodos ≤ 15 min, máx 4 veces/día con 60 min entre exposiciones), CMP-C (valor techo que jamás debe superarse). Res. 801/15 implementa SGA (9 pictogramas rombo blanco borde rojo + FDS de 16 secciones). Oxígeno mínimo legal en espacio confinado: 19,5% (18% en ventilación Art. 67).",
    trampa: "La FDS (Ficha de Datos de Seguridad) siempre debe estar disponible en el idioma del trabajador y en el puesto, no solo en oficina.",
    examenes: "Modelo 2026 (Punto 6 Choice) + Oral Vale"
  },
  {
    id: "dec-351-anexo-vii",
    norma: "Dec. 351/79 Cap. 18 y Anexo VII · IRAM 3517-2",
    articulo: "Incendio, Carga de Fuego y Evacuación",
    unidad: "U4",
    radar: "red",
    titulo: "Matafuegos, Potencial Extintor, Hidrantes y Evacuación",
    resumen: "Dotación base: mínimo 1 matafuego cada 200 m² y distancia máx. 20 m (Clase A) o 15 m (Clase B). Hidrantes E4 (Comercio R3, Ind/Dep R4 > 1.000 m²) y E3 (Ind/Dep R3 > 600 m²). Unidades de ancho de salida n = N / 100 (mín. legal 2 u.a.s. = 1,10 m). Clases: A sólidos, B líquidos/gases inflamables, C eléctricos energizados, D metales combustibles, K aceites/grasas cocina.",
    formulaHtml: mathBlock(
      `${sym("Q")} = ${frac(`&sum; (${sym("m", "i")} &times; ${sym("PCI", "i")})`, `18,41 &times; ${sym("S")}`)} &nbsp;&nbsp;|&nbsp;&nbsp; Cant. = ${ceilBox(frac(sym("S"), "200"))} &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("T", "sin cong.")} = ${sym("t", "det")} + ${sym("t", "al")} + ${sym("t", "reac")} + ${frac(sym("D"), sym("V"))}`
    ),
    trampa: "En Modelo 2026 piden elegir potencial extintor R3 (1A:4B hasta 15 kg/m²; 2A:6B de 16–30; 3A:8B de 31–60; 6A:10B de 61–100) SIN darte la tabla.",
    examenes: "Final 2020, Modelo 2026 (Punto 7)"
  },
  {
    id: "res-85-12-295-ruido",
    norma: "Res. SRT 85/12 · Res. 295/03 Anexo V · Dec. 351/79 Art. 87",
    articulo: "Ruido Laboral, NSCE y Dosis",
    unidad: "U5",
    radar: "red",
    titulo: "Protocolo de Ruido, Límites y Atenuación de Protectores",
    resumen: `Límite 85 dBA para jornada de 8 horas. Cada +3 dBA se reduce a la mitad el tiempo máximo (88→4 h, 91→2 h, 94→1 h). Dosis ${mathInline(`${sym("D")} = &sum; ${frac(sym("C", "i"), sym("T", "i"))} &le; 1`)}. Protección asumida de protector = Atenuación Media − Desviación Estándar. Art. 87 prioriza controles de ingeniería sobre EPP.`,
    formulaHtml: mathBlock(
      `NSCE = 10 &middot; log<sub>10</sub>(${frac("1", sym("T"))} &sum; ${sym("t", "i")} &middot; 10<sup>0,1&middot;${sym("N", "i")}</sup>) &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("L", "total")} = 10 &middot; log<sub>10</sub>(&sum; 10<sup>${frac(sym("L", "i"), "10")}</sup>)`
    ),
    trampa: "Si dos fuentes están ≥ 10 dB separadas, casi no suman. Si el NSCE > 85 dBA, la primera medida obligatoria NO es dar protectores sino ingeniería/aislamiento (Art. 87).",
    examenes: "Modelo 2026 (Punto 4)"
  },
  {
    id: "res-295-03-tgbh",
    norma: "Res. MTEySS 295/03 · Dec. 351/79 Cap. VIII",
    articulo: "Anexo III (Carga Térmica) y Anexo V (Vibraciones)",
    unidad: "U5",
    radar: "red",
    titulo: "Índice TGBH, Tensión Térmica y Vibraciones",
    resumen: `Mide estrés térmico con ${mathInline(sym("T", "BH"))} (bulbo húmedo), ${mathInline(sym("T", "G"))} (globo/calor radiante) y ${mathInline(sym("T", "BS"))} (bulbo seco), más adición por ropa (+0 verano, +3,5°C buzo tela, +5°C doble tela) y calor metabólico ${mathInline(`${sym("M")} = ${sym("M", "B")} + ${sym("M", "I")} + ${sym("M", "II")}`)}. Alerta fisiológica: sudoración profusa durante horas, pulso &gt; (180 − edad), ${mathInline(sym("T", "int"))} &gt; 38 / 38,5°C. Vibraciones: VMB (Raynaud, 10 min pausa/h) y VCE (resonancia 4–8 Hz eje Z).`,
    formulaHtml: mathBlock(
      `Con sol: TGBH = 0,7${sym("T", "BH")} + 0,2${sym("T", "G")} + 0,1${sym("T", "BS")} &nbsp;|&nbsp; Sin sol: TGBH = 0,7${sym("T", "BH")} + 0,3${sym("T", "G")}`
    ),
    trampa: `En interiores o sin carga solar se usa ${mathInline(`0,7${sym("T", "BH")} + 0,3${sym("T", "G")}`)} (NO lleva ${mathInline(sym("T", "BS"))}). Recordar sumar la corrección de ropa antes de comparar en Tabla 2.`,
    examenes: "2do Parcial 2024"
  },
  {
    id: "dec-351-art66-ergo",
    norma: "Dec. 351/79 Art. 65–67 · Res. 295/03 Anexo I · Res. 886/15",
    articulo: "Ventilación y Ergonomía",
    unidad: "U6",
    radar: "yellow",
    titulo: "Cubaje Mínimo, Presión Positiva/Negativa y Protocolo Ergonómico",
    resumen: `Art. 65: priorizar ventilación natural. Art. 66: volumen ${mathInline(`${sym("V")} = ${sym("N", "p")} &times; Cubaje`)} y superficie ${mathInline(`${sym("S")} = ${frac(sym("V"), sym("h"))}`)}. Presión positiva (${mathInline(`${sym("P", "int")} &gt; ${sym("P", "ext")}`)}) protege el interior (salas limpias/tableros); negativa protege el exterior (cabinas pintura/tóxicos). Res. 886/15 evalúa 9 factores ergonómicos y NAM (1–10) + fuerza pico en miembros superiores.`,
    formulaHtml: mathBlock(`${sym("V")} = ${sym("N", "personas")} &times; Cubaje &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("S")} = ${frac(sym("V"), sym("h"))}`),
    trampa: "No confundir presión positiva (evita que entre aire sucio) con negativa (evita que salga aire contaminado).",
    examenes: "Final 2020 (Ventilación)"
  },
  {
    id: "res-311-03-dec-911-96",
    norma: "Res. SRT 311/03 · Dec. 911/96",
    articulo: "Telecomunicaciones y Construcción",
    unidad: "U7",
    radar: "yellow",
    titulo: "Trabajo en Altura (≥ 2 m), Escaleras y Distancias Eléctricas",
    resumen: "Res. 311/03 (TV cable/telecom): habilitación renovable ≤ 2 años, excavaciones > 1,30 m entibadas, prohibidas escaleras metálicas cerca de tensión, arnés completo desde 2 m, Tabla 1 distancias mínimas (0,80 m hasta 33 kV; 1,50 m hasta 132 kV), Comité Mixto. Dec. 911/96: barandas 1,00 m + 0,50 m + rodapié 15 cm; escalera sobrepasa 1 m arriba y relación inclinación 1:4.",
    trampa: "En tendidos compartidos rige la distancia de seguridad de la TENSIÓN MÁS ELEVADA, aunque trabajes sobre fibra o coaxil.",
    examenes: "Oral Dic 2025 + Comisiones Informática"
  },
  {
    id: "normas-blancas-historia",
    norma: "Dec. 617/97 · 249/07 · Ley 11.544 · 9688 · Res. 896/99 · 299/11 · 905/15 · 960/15 · ISO 31010 / 45001",
    articulo: "Reconocimiento en 1 línea",
    unidad: "U1–U6",
    radar: "white",
    titulo: "Normas Complementarias y Estándares de Gestión",
    resumen: "Dec. 617/97 Agro; Dec. 249/07 Minería; Ley 11.544 jornada 8 h normal / 6 h insalubre; Res. 896/99 Sello S EPP; Res. 299/11 constancia entrega EPP; Res. 905/15 funciones servicios HyS; Res. 960/15 autoelevadores; Res. 523/07 / IRAM 3800 / ISO 45001 gestión PHVA; ISO 31010 técnicas de análisis de riesgo.",
    trampa: "No desperdiciar horas memorizando detalles de estas normas salvo que ya domines al 100% las marcas 🔴 y 🟡.",
    examenes: "Solo reconocimiento"
  }
];

export const FORMULA_CARDS = [
  {
    id: "f-te",
    titulo: "Trabajadores Equivalentes (Dec. 1338/96)",
    radar: "red",
    formulaHtml: mathBlock(`${sym("TE")} = ${sym("N", "Prod")} + 0,50 &times; ${sym("N", "Adm")}`),
    nota: "Contratistas externos NO suman. Técnico Auxiliar obligatorio: 150 ≤ TE ≤ 450. Médico: 151–300 → 5 h/sem; 301–500 → 10 h/sem."
  },
  {
    id: "f-ilum",
    titulo: "Iluminación Laboral (Res. SRT 84/12)",
    radar: "red",
    formulaHtml: mathBlock(
      `${sym("x")} = ${frac(`${sym("L")} &times; ${sym("A")}`, `${sym("h", "lum")} &times; (${sym("L")} + ${sym("A")})`)} &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("N", "min")} = (round(${sym("x")}) + 2)<sup>2</sup>` +
      `<br/>` +
      `${sym("E", "media")} = ${frac(`&sum; ${sym("E", "i")}`, sym("N", "medido"))} &ge; ${sym("E", "req")} &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("E", "min")} &ge; ${frac(sym("E", "media"), "2")}`
    ),
    nota: `Si dan altura total de techo: ${mathInline(`${sym("h", "lum")} = ${sym("h", "techo")} &minus; 0,80 m`)}. Siempre verificar: (1) Suficiencia ${mathInline(`${sym("N", "med")} &ge; ${sym("N", "mín")}`)}, (2) ${mathInline(`${sym("E", "media")} &ge; ${sym("E", "req")}`)}, (3) Uniformidad ${mathInline(`${sym("E", "mín")} &ge; ${frac(sym("E", "media"), "2")}`)}.`
  },
  {
    id: "f-ruido",
    titulo: "Ruido: Suma, NSCE, Dosis y Potencia (Res. 85/12 y 295/03)",
    radar: "red",
    formulaHtml: mathBlock(
      `${sym("L", "total")} = 10 &middot; log<sub>10</sub>(&sum; 10<sup>${frac(sym("L", "i"), "10")}</sup>) &nbsp;&nbsp;|&nbsp;&nbsp; NSCE = 10 &middot; log<sub>10</sub>(${frac("1", sym("T"))} &sum; ${sym("t", "i")} &middot; 10<sup>0,1&middot;${sym("N", "i")}</sup>)` +
      `<br/>` +
      `${sym("D")} = ${frac(sym("C", "1"), sym("T", "1"))} + ${frac(sym("C", "2"), sym("T", "2"))} + &hellip; &le; 1 &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("I")} = 10<sup>${frac(sym("L", "I"), "10")}</sup> &middot; 10<sup>&minus;12</sup> &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("P")} = ${sym("I")} &middot; 4&pi;${sym("r")}<sup>2</sup>`
    ),
    nota: `Protector auditivo: Protección Asumida = Media − Desv. Estándar. Valores ${mathInline(sym("T", "i"))} límite: 85 dBA→8 h, 88→4 h, 91→2 h, 94→1 h, 82→16 h, 80→24 h.`
  },
  {
    id: "f-incendio",
    titulo: "Carga de Fuego, Matafuegos y Evacuación (Anexo VII)",
    radar: "red",
    formulaHtml: mathBlock(
      `${sym("Q")} = ${frac(`&sum; (${sym("m", "i")} &times; ${sym("PCI", "i")})`, `18,41 &times; ${sym("S")}`)} &nbsp;&nbsp;|&nbsp;&nbsp; Cant. = ${ceilBox(frac(sym("S"), "200"))}` +
      `<br/>` +
      `${sym("n", "u.a.s.")} = ${frac(sym("N"), "100")} &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("T", "Togawa")} = ${frac(sym("N"), `${sym("A")} &times; ${sym("K")}`)} + ${frac(sym("D"), sym("V"))}`
    ),
    nota: `Sin congestión: ${mathInline(`${sym("T")} = ${sym("t", "det")} + ${sym("t", "al")} + ${sym("t", "reac")} + ${frac(sym("D"), sym("V"))}`)}. Mínimo 2 u.a.s. (1,10 m).`
  },
  {
    id: "f-tgbh",
    titulo: "Carga Térmica TGBH (Res. 295/03 Anexo III)",
    radar: "red",
    formulaHtml: mathBlock(
      `Con sol: TGBH = 0,7${sym("T", "BH")} + 0,2${sym("T", "G")} + 0,1${sym("T", "BS")}` +
      `<br/>` +
      `Sin sol: TGBH = 0,7${sym("T", "BH")} + 0,3${sym("T", "G")} &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("M")} = ${sym("M", "B")} + ${sym("M", "I")} + ${sym("M", "II")}`
    ),
    nota: "Sumar adición por ropa: verano +0°C, buzo tela +3,5°C, doble tela +5°C."
  },
  {
    id: "f-vent",
    titulo: "Ventilación Mínima (Dec. 351/79 Art. 66)",
    radar: "yellow",
    formulaHtml: mathBlock(`${sym("V")} = ${sym("N", "p")} &times; Cubaje &nbsp;&nbsp;|&nbsp;&nbsp; ${sym("S")} = ${frac(sym("V"), sym("h"))}`),
    nota: "Actividad sedentaria (cubaje m³/p → caudal m³/h·p): 3→43, 6→29, 9→21, 12→15, 15→12."
  }
];
