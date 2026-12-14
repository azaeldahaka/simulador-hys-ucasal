/**
 * Banco de Definiciones Correctas Anti-Obvias + Leyes y Artículos (Unidades I a VII).
 * Cada ítem presenta 4 opciones muy parecidas para entrenar precisión conceptual y legal.
 */
import { frac, sym, mathInline } from "../core/math.js";

export const DEFINITION_QUESTIONS = [
  {
    id: "def-1",
    unidad: "U1",
    radar: "red",
    norma: "Ley 19.587 Art. 4",
    promptHtml: "¿Cuál es la redacción y secuencia exacta de acciones que fija el <strong>Art. 4 inciso b</strong> de la Ley 19.587?",
    options: [
      "Prevenir, reducir, eliminar o aislar los riesgos de los distintos centros o puestos de trabajo.",
      "Identificar, predecir, evaluar y mitigar los riesgos ambientales previos a una obra.",
      "Prevenir, reparar, recalificar y recolocar a los trabajadores ante accidentes o enfermedades.",
      "Contemplar, mitigar, indemnizar y auditar todos los accidentes dentro del establecimiento."
    ],
    correctIndex: 0,
    explanation: "Art. 4 Ley 19.587: (a) proteger la vida e integridad psicofísica; (b) prevenir, reducir, eliminar o aislar riesgos; (c) estimular actitud positiva. ('Identificar, predecir, evaluar y mitigar' es EIA; 'reparar y recalificar' es LRT 24.557)."
  },
  {
    id: "def-2",
    unidad: "U1",
    radar: "red",
    norma: "Ley 19.587 Art. 3 vs Ley 24.557 Art. 39 inc. 5",
    promptHtml: "¿Qué artículo de qué ley fundamenta la facultad de la ART de repetir contra un tercero responsable (y sobre el cual se pacta la <strong>Cláusula de No Repetición</strong>)?",
    options: [
      "Art. 39 inciso 5 de la Ley 24.557 (LRT), sin liberar al comitente del Art. 3 de la Ley 19.587.",
      "Art. 3 de la Ley 24.557 (LRT), que exime solidariamente al comitente principal.",
      "Art. 13 del Decreto 1338/96, aplicable cuando hay contratistas en planta.",
      "Art. 9 de la Ley 19.587, mediante acuerdo directo entre el empleador y el trabajador."
    ],
    correctIndex: 0,
    explanation: "El Modelo 2026 (Punto 1d) pregunta explícitamente el artículo: Art. 39 inc. 5 de la Ley 24.557. Y el Art. 3 de la Ley 19.587 mantiene la responsabilidad solidaria del comitente."
  },
  {
    id: "def-3",
    unidad: "U1",
    radar: "red",
    norma: "Res. SRT 81/19 y 37/10",
    promptHtml: "¿Cuál es la definición correcta de <strong>RAR (Relevamiento de Agentes de Riesgo)</strong>?",
    options: [
      "Declaración jurada anual (o por cambios) del empleador ante la ART con la nómina de expuestos y códigos ESOP para que la ART realice los exámenes periódicos.",
      "Informe mensual que presenta la ART ante el Ministerio de Trabajo para aprobar las horas del Técnico Auxiliar según TE.",
      "Protocolo único de medición de ruido e iluminación en puestos administrativos realizado cada 5 años por el empleador.",
      "Certificado que entrega el médico laboral al ingreso del trabajador en reemplazo del examen preocupacional."
    ],
    correctIndex: 0,
    explanation: "RAR (Res. SRT 81/19 / 46/18 + 37/10): lo confecciona el empleador ante la ART anualmente para programar exámenes médicos periódicos."
  },
  {
    id: "def-4",
    unidad: "U1",
    radar: "red",
    norma: "Cátedra HyS — Definición",
    promptHtml: "¿Cómo define la cátedra el concepto de <strong>Ambiente de Trabajo</strong> (distinto a ISO 9001)?",
    options: [
      "Es aquel en el que el trabajador no solo está bien, sino que también se siente bien.",
      "Conjunto de factores químicos y físicos dentro de los límites CMP sin presencia de incidentes.",
      "Entorno natural de aire, agua, suelo, flora y fauna donde opera una organización (ISO 14001).",
      "Sector físico delimitado por muros resistentes al fuego según Dec. 351/79 Anexo VII."
    ],
    correctIndex: 0,
    explanation: "Frase textual de cátedra: 'Es aquel en el que el trabajador no solo está bien, sino que también se siente bien' (ISO 14001 define Medio Ambiente; Anexo VII define Sector de Incendio)."
  },
  {
    id: "def-5",
    unidad: "U1",
    radar: "red",
    norma: "Cátedra HyS — Peligro vs Riesgo",
    promptHtml: "¿Cuál opción distingue con precisión técnica <strong>Peligro</strong> y <strong>Riesgo</strong>?",
    options: [
      "Peligro es la fuente, situación o acto con potencial de daño; Riesgo es la combinación de probabilidad y severidad de ese daño.",
      "Peligro es la probabilidad estadística anual de muerte; Riesgo es la máquina o sustancia sin resguardo.",
      "Son términos sinónimos utilizados indistintamente cuando la gravedad es Intolerable en la Matriz.",
      "Peligro existe solo cuando ya ocurrió un accidente con lesión; Riesgo existe únicamente antes del turno."
    ],
    correctIndex: 0,
    explanation: "Sin peligro previo no existe riesgo. Ejemplo: cable pelado = peligro; electrocución (probabilidad × severidad) = riesgo."
  },
  {
    id: "def-6",
    unidad: "U1",
    radar: "red",
    norma: "Ley 24.557 vs Cátedra — Accidente e Incidente",
    promptHtml: "¿Qué diferencia correctamente un <strong>Incidente</strong> de un <strong>Accidente de Trabajo (según cátedra)</strong>?",
    options: [
      "El Incidente ocurre por las mismas causas que un accidente pero por azar no deja lesión ni daño; el Accidente (cátedra) resulta necesariamente en lesión.",
      "El Incidente provoca bajas laborales de hasta 10 días; el Accidente exige incapacidad permanente.",
      "El Incidente solo sucede in itinere; el Accidente ocurre exclusivamente dentro del establecimiento.",
      "El Incidente no tiene causas identificables; el Accidente sí responde al 1° Axioma."
    ],
    correctIndex: 0,
    explanation: "Ambos tienen las mismas causas (3° Axioma / Pirámide de Bird: 600 incidentes → 1 grave), pero sin lesión es Incidente."
  },
  {
    id: "def-7",
    unidad: "U1",
    radar: "yellow",
    norma: "Dec. 658/96 — Enfermedad Profesional",
    promptHtml: "¿Qué define a una <strong>Enfermedad Profesional</strong> en la legislación argentina?",
    options: [
      "Daño a la salud contraído de forma lenta y progresiva por exposición continua, que figura en el listado del Dec. 658/96 cumpliendo la tríada agente–cuadro–actividad (o dictamen de CM/CMC).",
      "Cualquier dolencia súbita ocurrida dentro de la jornada laboral, incluso sin relación con los agentes del puesto.",
      "Lesión traumática aguda por golpe de máquina cubierta únicamente por la Ley 11.544.",
      "Enfermedad inculpable preexistente acreditada en el examen preocupacional realizado por la ART."
    ],
    correctIndex: 0,
    explanation: "Recordar la tríada (agente, cuadro clínico, actividad) y que el preocupacional lo hace el empleador (las preexistencias acreditadas allí quedan excluidas de la LRT)."
  },
  {
    id: "def-8",
    unidad: "U1",
    radar: "yellow",
    norma: "Ley 19.587 Art. 9 y 10",
    promptHtml: "¿Qué pareja asigna correctamente obligaciones del <strong>Empleador (Art. 9)</strong> y del <strong>Trabajador (Art. 10)</strong>?",
    options: [
      "Empleador (Art. 9): preocupacionales, mantener máquinas seguras, entregar EPP y capacitar · Trabajador (Art. 10): cumplir normas, usar EPP, someterse a exámenes y cuidar avisos.",
      "Empleador (Art. 9): usar EPP y realizar capacitaciones · Trabajador (Art. 10): pagar los exámenes periódicos y denunciar a la ART.",
      "Empleador (Art. 9): fijar horas-médico semanales · Trabajador (Art. 10): redactar el RAR anual ante la SRT.",
      "Empleador (Art. 9): contratar una ART sin controles en planta · Trabajador (Art. 10): comprar su propia ropa dieléctrica."
    ],
    correctIndex: 0,
    explanation: "Art. 9 = deberes del empleador (incluye preocupacionales y mantener instalaciones); Art. 10 = deberes del trabajador (uso de EPP, exámenes, cartelería y capacitaciones)."
  },
  {
    id: "def-9",
    unidad: "U1",
    radar: "yellow",
    norma: "Decretos por Actividad",
    promptHtml: "¿Qué decreto/resolución corresponde a cada actividad específica cuando desplaza parcialmente al reglamento general <strong>Dec. 351/79</strong>?",
    options: [
      "Dec. 911/96 Construcción · Dec. 617/97 Agro · Dec. 249/07 Minería · Res. 311/03 TV Cable/Telecom.",
      "Dec. 911/96 Minería · Dec. 617/97 Construcción · Dec. 249/07 Agro · Res. 311/03 Servicios de HyS.",
      "Dec. 1338/96 Construcción · Dec. 658/96 Agro · Res. 295/03 TV Cable · Res. 84/12 Minería.",
      "Dec. 351/79 Construcción exclusiva · Dec. 911/96 Oficinas · Res. 85/12 Agro."
    ],
    correctIndex: 0,
    explanation: "Mapa fijo de decretos: 351/79 general supletorio; 1338/96 servicios e TE; 911/96 construcción; 617/97 agro; 249/07 minería; Res. 311/03 TV por cable."
  },
  {
    id: "def-10",
    unidad: "U2",
    radar: "yellow",
    norma: "Res. SRT 743/03",
    promptHtml: "¿Cuál es la definición legal de <strong>Accidente Industrial Mayor (Res. SRT 743/03)</strong>?",
    options: [
      "Suceso inesperado y súbito (emisión, incendio o explosión importante) por desarrollo anormal con intervención de sustancias peligrosas del Anexo I, con peligro grave dentro o fuera del establecimiento.",
      "Todo accidente de trabajo con más de 15 días de baja médica o fractura expuesta en taller.",
      "Cualquier incidente sin lesión repetido más de 10 veces según la Pirámide de Bird.",
      "Incendio de papeles en oficina administrativa mayor a 200 m² sin sustancias químicas."
    ],
    correctIndex: 0,
    explanation: "Exige sustancias peligrosas listadas en Anexo I y potencial peligro grave interno o externo (obliga inscripción vía ART en el Registro Nacional)."
  },
  {
    id: "def-11",
    unidad: "U3",
    radar: "red",
    norma: "Dec. 351/79 Anexo VI — 5 Reglas de Oro",
    promptHtml: "¿Cuál es el orden correcto e inalterable de la <strong>Consignación Eléctrica (5 Reglas de Oro)</strong> antes de trabajar sin tensión?",
    options: [
      "1) Corte efectivo/visible → 2) Bloqueo LOTO + tarjeta → 3) Verificar ausencia de tensión → 4) PAT y cortocircuito → 5) Señalizar zona.",
      "1) Verificar ausencia de tensión → 2) Señalizar → 3) Corte visible → 4) Bloqueo LOTO → 5) Puesta a tierra.",
      "1) Puesta a tierra → 2) Bloqueo LOTO → 3) Corte visible → 4) Usar guantes aislantes → 5) Verificar tensión.",
      "1) Bloqueo LOTO únicamente → 2) Avisar al supervisor → 3) Trabajar con escalera metálica seca."
    ],
    correctIndex: 0,
    explanation: "No podés verificar ausencia ni poner a tierra si primero no cortaste y bloqueaste para que nadie reconecte."
  },
  {
    id: "def-12",
    unidad: "U3",
    radar: "red",
    norma: "Dec. 351/79 Anexo VI — Contactos y Daño",
    promptHtml: "¿Qué distingue un <strong>Contacto Directo</strong> de un <strong>Contacto Indirecto</strong>?",
    options: [
      "Directo es tocar partes activas habitualmente bajo tensión (ej. cable pelado); Indirecto es tocar masas/carcasas puestas accidentalmente bajo tensión por falla de aislación (ej. heladera con fuga).",
      "Directo ocurre únicamente en Alta Tensión (> 33 kV); Indirecto ocurre en Baja Tensión (≤ 1000 V).",
      "Directo protege mediante térmica; Indirecto solo ocurre cuando la resistencia de jabalina es < 10 Ω.",
      "Directo es cuando no hay lesión visible; Indirecto es cuando supera los 200 mA."
    ],
    correctIndex: 0,
    explanation: "Contra contacto indirecto actúan en conjunto la Puesta a Tierra (< 10 Ω) + el Interruptor Diferencial (≤ 30 mA)."
  },
  {
    id: "def-13",
    unidad: "U3",
    radar: "red",
    norma: "Res. SRT 84/12 — Magnitudes",
    promptHtml: "¿Cuál es la definición correcta de <strong>Iluminancia (E)</strong> frente a Flujo Luminoso (Φ)?",
    options: [
      `Iluminancia (${mathInline(sym("E"))}) es la cantidad de flujo luminoso que incide sobre una superficie (unidad: ${mathInline(`lux = ${frac("lm", "m<sup>2</sup>")}`)}, medida con luxómetro); Flujo (&Phi;) es la potencia luminosa total emitida (lumen).`,
      `Iluminancia (${mathInline(sym("E"))}) es la potencia luminosa emitida por la lámpara en todas direcciones medida en candelas.`,
      `Iluminancia (${mathInline(sym("E"))}) es la relación entre lúmenes y watts consumidos (${mathInline(frac("lm", "W"))}), medida con sonómetro integrador.`,
      `Iluminancia (${mathInline(sym("E"))}) es el brillo reflejado hacia el ojo del observador medido exclusivamente en nits (${mathInline(frac("cd", "m<sup>2</sup>"))}).`
    ],
    correctIndex: 0,
    explanation: `&Phi; &rarr; lúmenes (lm); Rendimiento &rarr; ${mathInline(frac("lm", "W"))}; Intensidad (${mathInline(sym("I"))}) &rarr; candelas (cd); Iluminancia (${mathInline(sym("E"))}) &rarr; lux (lx) con luxómetro; Luminancia (${mathInline(sym("L"))}) &rarr; ${mathInline(frac("cd", "m<sup>2</sup>"))}.`
  },
  {
    id: "def-14",
    unidad: "U4",
    radar: "yellow",
    norma: "Dec. 351/79 Anexo III · Res. 295/03",
    promptHtml: "¿Qué significan respectivamente <strong>CMP</strong>, <strong>CMP-CPT</strong> y <strong>CMP-C</strong> en Higiene Química?",
    options: [
      "CMP: promedio ponderado para 8 h/día (40 h/sem) · CMP-CPT: cortos períodos ≤ 15 min (máx 4/día) · CMP-C: valor techo que jamás debe superarse.",
      "CMP: valor instantáneo máximo permitido · CMP-CPT: dosis semanal de ruido · CMP-C: concentración mínima de oxígeno (19,5%).",
      "CMP: carga de fuego equivalente en madera · CMP-CPT: coeficiente de flujo Togawa · CMP-C: potencia de extintores Clase C.",
      "Son tres sinónimos equivalentes que permiten promediar picos tóxicos durante un mes laboral."
    ],
    correctIndex: 0,
    explanation: "Además recordar BEI (Índice Biológico de Exposición en sangre/orina/aire exhalado) y SGA (Res. 801/15)."
  },
  {
    id: "def-15",
    unidad: "U4",
    radar: "red",
    norma: "Dec. 351/79 Anexo VII — Fuego e Hidrantes",
    promptHtml: "¿Qué expresa el <strong>Potencial Extintor (ej. 2A : 6B)</strong> y cuándo exige Hidrantes la <strong>Condición E4</strong>?",
    options: [
      "Indica la capacidad relativa de extinción para fuegos Clase A y Clase B según Carga de Fuego Q y Riesgo; E4 exige red de hidrantes en Comercio R3 (o Ind/Dep R4) cuando el sector supera 1.000 m² en planta baja.",
      "Indica la cantidad de matafuegos en litros cada 200 m²; E4 exige hidrantes a partir de 200 m² en oficinas.",
      "Representa el peso neto del cilindro en kg; E4 se aplica únicamente a subsuelos de menos de 100 m².",
      "Es la presión mínima en bar de los rociadores automáticos según la norma IRAM 2183."
    ],
    correctIndex: 0,
    explanation: "E3: Industria/Depósito R3 > 600 m². E4: Comercio R3 o Industria/Depósito R4 > 1.000 m² en PB (500 m² en subsuelo)."
  },
  {
    id: "def-16",
    unidad: "U5",
    radar: "red",
    norma: "Res. SRT 85/12 · Res. 295/03",
    promptHtml: `¿Qué mide el <strong>NSCE</strong> y cómo se calcula la <strong>Protección Asumida</strong> de un protector auditivo?`,
    options: [
      `NSCE es el nivel sonoro constante en 8 h con igual energía acústica que los tramos variables (${mathInline(`10&middot;log<sub>10</sub>(${frac("1", sym("T"))}&sum;${sym("t", "i")}&middot;10<sup>0,1${sym("N", "i")}</sup>)`)}); Protección Asumida = Atenuación Media − Desv. Estándar.`,
      "NSCE es el promedio aritmético lineal de los decibeles medidos; Protección Asumida = Atenuación Media + Desv. Estándar.",
      "NSCE es la presión sonora pico de impacto medida sin ponderación A; Protección Asumida es igual al NRR sin descuento.",
      `NSCE mide exclusivamente vibraciones mano-brazo en Hz; Protección Asumida = ${mathInline(frac("Potencia", "4&pi;r<sup>2</sup>"))}.`
    ],
    correctIndex: 0,
    explanation: "Nunca promediar dBA aritméticamente ni sumar la desviación estándar: la desviación estándar SE RESTA a la atenuación media."
  },
  {
    id: "def-17",
    unidad: "U5",
    radar: "red",
    norma: "Res. 295/03 Anexo III — Carga Térmica",
    promptHtml: "¿Qué diferencia el <strong>Estrés Térmico</strong> de la <strong>Tensión Térmica</strong> y qué mide el <strong>Termómetro de Globo (T<sub>G</sub>)</strong>?",
    options: [
      `Estrés térmico es la carga neta de calor ambiental + metabólica a la que se expone el trabajador; Tensión térmica es la respuesta fisiológica del cuerpo; ${mathInline(sym("T", "G"))} mide calor radiante.`,
      `Estrés térmico es el aumento de pulso cardíaco; Tensión térmica es la humedad del aire medida por el anemómetro; ${mathInline(sym("T", "G"))} mide presión barométrica.`,
      "Son dos nombres del índice TGBH cuando no hay exposición solar directa en exteriores.",
      `${mathInline(sym("T", "G"))} mide temperatura seca del aire y el estrés por frío comienza por encima de 38,5 °C internos.`
    ],
    correctIndex: 0,
    explanation: `${mathInline(sym("T", "BH"))} = humedad/evaporación; ${mathInline(sym("T", "G"))} = calor radiante (esfera negro de humo); ${mathInline(sym("T", "BS"))} = temperatura seca del aire; Anemómetro = velocidad del aire.`
  },
  {
    id: "def-18",
    unidad: "U6",
    radar: "yellow",
    norma: "Res. SRT 886/15 + Dec. 351/79 Art. 65–67",
    promptHtml: "¿Para qué sirve el <strong>NAM</strong> en la Res. 295/03 / 886/15 y cuándo se aplica <strong>Presión Positiva</strong> vs <strong>Presión Negativa</strong>?",
    options: [
      "NAM (Nivel de Actividad Manual 1–10) evalúa tareas repetitivas de miembros superiores junto a la Fuerza Pico; Presión Positiva protege el interior (salas limpias/tableros) y Negativa confina contaminantes adentro (cabinas pintura/tóxicos).",
      "NAM mide el ruido continuo equivalente en oficinas; Presión Positiva saca tóxicos hacia afuera sin filtros.",
      "NAM calcula unidades de ancho de salida según Factor X; Presión Negativa inyecta aire sucio en quirófanos.",
      "NAM establece los kilogramos máximos de matafuegos; Presión Positiva se usa exclusivamente en excavaciones > 1,30 m."
    ],
    correctIndex: 0,
    explanation: `Presión positiva (${mathInline(`${sym("P", "int")} &gt; ${sym("P", "ext")}`)}) impide que entre suciedad/gases; Presión negativa (${mathInline(`${sym("P", "int")} &lt; ${sym("P", "ext")}`)}) impide que salgan contaminantes del recinto.`
  },
  {
    id: "def-19",
    unidad: "U7",
    radar: "yellow",
    norma: "Res. SRT 311/03 y Dec. 911/96",
    promptHtml: "¿Cuáles son las reglas clave obligatorias de <strong>altura y escaleras</strong> según <strong>Dec. 911/96</strong> y <strong>Res. 311/03</strong>?",
    options: [
      "Altura desde ≥ 2 m exige barandas (1,00 / 0,50 / 15 cm rodapié) o arnés completo; escaleras relación 1:4 y sobrepasar 1 m arriba; prohibidas escaleras metálicas cerca de tensión (usar dieléctricas).",
      "Altura a partir de 5 m únicamente; escaleras relación 1:2 apoyadas 20 cm sobre el borde; permitidas escaleras de aluminio si el cable es coaxil.",
      "Habilitación Res. 311/03 dura 10 años sin renovación; excavaciones > 3 m llevan entibado; arnés con anillas remachadas.",
      "Distancia mínima de seguridad de 0,20 m para líneas de 132 kV si el técnico lleva casco plástico."
    ],
    correctIndex: 0,
    explanation: "Res. 311/03: habilitación renovable ≤ 2 años; excavaciones > 1,30 m entibadas; prohibidas anillas remachadas y escaleras metálicas; distancias de tabla según tensión más alta."
  },
  {
    id: "def-20",
    unidad: "U1",
    radar: "white",
    norma: "Normas Complementarias (⚪ Reconocimiento)",
    promptHtml: "¿Qué vínculo norma–tema es completamente exacto entre las resoluciones y estándares de reconocimiento?",
    options: [
      "Res. 896/99 Sello S (EPP) · Res. 299/11 entrega EPP · Res. 900/15 PAT · Res. 960/15 autoelevadores · Ley 11.544 jornada 8h/6h insalubre.",
      "Res. 896/99 Iluminación · Res. 299/11 Ruido · Res. 900/15 Accidentes Mayores · Ley 11.544 Residuos Peligrosos.",
      "Dec. 617/97 Minería · Dec. 249/07 Construcción · Res. 801/15 Autoelevadores · ISO 31010 Ergonomía.",
      "IRAM 2183 cañerías · IRAM 2507 cables 3F+N · IRAM 10005 ensayos hidráulicos de matafuegos."
    ],
    correctIndex: 0,
    explanation: "Repaso en 1 línea de las marcas ⚪: 896/99 Sello S; 299/11 constancia EPP; 900/15 PAT; 960/15 autoelevadores; 11.544 jornada (6 h insalubre); 617/97 Agro; 249/07 Minería."
  }
];
