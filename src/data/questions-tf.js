/**
 * Banco de Verdadero / Falso Capcioso (Nivel Final UCASAL — Unidades I a VII).
 * Incluye trampas literales de finales 2020, 2024, 2025 y Modelo 2026 con Radar Cazabobos.
 */
import { frac, sym, ceilBox, mathInline } from "../core/math.js";

export const TF_QUESTIONS = [
  // ================= UNIDAD I — MARCO LEGAL, ART, AMBIENTAL =================
  {
    id: "tf-u1-1",
    unidad: "U1",
    radar: "red",
    norma: "Ley 19.587 Art. 4",
    statementHtml: "El objeto de la HyS según la cátedra y el Art. 4 de la Ley 19.587 es contemplar todos los accidentes y enfermedades profesionales, mitigando sus daños cuando ocurran.",
    answer: false,
    radarTrap: "FALSO. Trampa clásica de Final: la frase oficial es 'ELIMINAR todos los accidentes y enfermedades profesionales por medio de la prevención, o disminuir sus consecuencias en caso de fallo' (y el Art. 4 ordena exactamente: prevenir, reducir, eliminar o aislar)."
  },
  {
    id: "tf-u1-2",
    unidad: "U1",
    radar: "red",
    norma: "Ley 19.587 Art. 3 + Ley 24.557 Art. 39 inc. 5",
    statementHtml: "Cuando una empresa contratista entrega a la empresa principal una Cláusula de No Repetición vigente de su ART, la empresa principal queda legalmente liberada de controlar las condiciones de HyS del personal contratado dentro de su planta.",
    answer: false,
    radarTrap: "FALSO (Modelo 2026 Punto 1d + Final 2020). La Cláusula de No Repetición (Art. 39 inc. 5 LRT) solo impide que la ART del contratista repita económicamente contra el comitente; el comitente mantiene responsabilidad solidaria por el Art. 3 de la Ley 19.587."
  },
  {
    id: "tf-u1-3",
    unidad: "U1",
    radar: "red",
    norma: "Ley 24.557 vs Ley 19.587",
    statementHtml: "Promover la recalificación y la recolocación profesional del trabajador damnificado es uno de los cuatro objetivos centrales de la Ley de Riesgos del Trabajo (Ley 24.557).",
    answer: true,
    radarTrap: "VERDADERO. Los 4 objetivos de la LRT (24.557) son: prevenir, reparar, recalificar/recolocar y promover la negociación colectiva. Trampa típica: atribuírselo a la Ley 19.587."
  },
  {
    id: "tf-u1-4",
    unidad: "U1",
    radar: "red",
    norma: "Res. SRT 37/10 vs Art. 9 Ley 19.587",
    statementHtml: "La ART es la responsable directa de financiar y ejecutar tanto los exámenes médicos preocupacionales (de ingreso) como los exámenes periódicos de los trabajadores expuestos.",
    answer: false,
    radarTrap: "FALSO (Parciales 2024 y 2025). Los exámenes preocupacionales son obligación exclusiva del EMPLEADOR (Art. 9 Ley 19.587); la ART realiza los exámenes periódicos sobre la nómina declarada en el RAR (Res. 37/10)."
  },
  {
    id: "tf-u1-5",
    unidad: "U1",
    radar: "red",
    norma: "Dec. 1338/96 Art. 4–13",
    statementHtml: `Para calcular los Trabajadores Equivalentes (${mathInline(`${sym("TE")} = ${sym("N", "Prod")} + 0,50 &times; ${sym("N", "Adm")}`)}), deben sumarse los trabajadores tercerizados de limpieza o mantenimiento que cumplen jornada completa dentro del predio.`,
    answer: false,
    radarTrap: "FALSO (Modelo 2026 Punto 1a). Los contratistas o tercerizados externos pertenecen a otra razón social con su propia ART y NO se suman para calcular los TE del establecimiento."
  },
  {
    id: "tf-u1-6",
    unidad: "U1",
    radar: "red",
    norma: "Dec. 1338/96 Art. 13",
    statementHtml: "Una empresa Categoría B que alcanza exactamente 150 Trabajadores Equivalentes (TE) queda exceptuada de contar con un Técnico Auxiliar en Higiene y Seguridad, ya que este se exige recién a partir de 151 TE.",
    answer: false,
    radarTrap: "FALSO. El Art. 13 del Dec. 1338/96 exige Técnico Auxiliar en el rango cerrado de 150 a 450 TE inclusive (con 150 TE exactos YA corresponde)."
  },
  {
    id: "tf-u1-7",
    unidad: "U1",
    radar: "red",
    norma: "Res. SRT 81/19 (RAR)",
    statementHtml: "El Relevamiento de Agentes de Riesgo (RAR) es una declaración jurada de periodicidad anual que confecciona el empleador y presenta ante la ART informando la nómina de expuestos y códigos ESOP.",
    answer: true,
    radarTrap: "VERDADERO (Modelo 2026 Punto 1c). Además debe actualizarse ante altas o cambios de puesto/agentes de riesgo."
  },
  {
    id: "tf-u1-8",
    unidad: "U1",
    radar: "red",
    norma: "Ley 24.557 — In Itinere y Exclusiones",
    statementHtml: "Un accidente ocurrido en el trayecto habitual entre el domicilio del trabajador y el trabajo sigue siendo cubierto como accidente 'in itinere' aunque el trabajador haya desviado dos horas su recorrido por un trámite bancario personal.",
    answer: false,
    radarTrap: "FALSO. El accidente in itinere exige que el trayecto NO haya sido interrumpido ni alterado por causas ajenas al trabajo (salvo excepciones declaradas previamente como estudio, otro empleo o familiar enfermo)."
  },
  {
    id: "tf-u1-9",
    unidad: "U1",
    radar: "red",
    norma: "Jerarquía de Controles",
    statementHtml: "Implementar un permiso de trabajo escrito, cartelería preventiva y capacitación al personal constituye un Control de Ingeniería dentro de la Jerarquía de Controles.",
    answer: false,
    radarTrap: "FALSO. Procedimientos, permisos, capacitación, rotación y alarmas son Controles ADMINISTRATIVOS (nivel 4). Controles de Ingeniería (nivel 3) modifican físicamente la máquina o el ambiente (resguardos, disyuntor, extracción localizada)."
  },
  {
    id: "tf-u1-10",
    unidad: "U1",
    radar: "yellow",
    norma: "Ley 25.675 (EIA)",
    statementHtml: "La Evaluación de Impacto Ambiental (EIA) es un procedimiento previo a ejecutar un proyecto destinado a identificar, predecir, evacuar y mitigar sus impactos ambientales.",
    answer: false,
    radarTrap: "FALSO (Trampa literal Final 2020). Dice 'evacuar' en lugar de 'EVALUAR'. La definición correcta es identificar, predecir, EVALUAR y mitigar."
  },
  {
    id: "tf-u1-11",
    unidad: "U1",
    radar: "yellow",
    norma: "Dec. 658/96 (EP)",
    statementHtml: "Una quemadura térmica sufrida en el acto por contacto accidental con una cañería caliente de caldera se clasifica legalmente como Enfermedad Profesional si figura el calor en el listado.",
    answer: false,
    radarTrap: "FALSO. La Enfermedad Profesional se contrae de forma LENTA Y PROGRESIVA por exposición continua; un hecho súbito y violento con lesión inmediata es Accidente de Trabajo."
  },
  {
    id: "tf-u1-12",
    unidad: "U1",
    radar: "yellow",
    norma: "Leyes Ambientales (24.051 vs 25.612 vs 25.916)",
    statementHtml: "La Ley 24.051 regula específicamente la gestión integral de los Residuos Sólidos Urbanos (RSU), mientras que la Ley 25.916 regula los Residuos Peligrosos.",
    answer: false,
    radarTrap: "FALSO (Están invertidas). Ley 24.051 = Residuos Peligrosos; Ley 25.612 = Residuos Industriales; Ley 25.916 = Residuos Sólidos Urbanos (RSU); Ley 25.675 = General del Ambiente; Ley 7070 = Salta."
  },

  // ================= UNIDAD II — AXIOMAS, CAUSALIDAD, ACCIDENTE MAYOR =================
  {
    id: "tf-u2-1",
    unidad: "U2",
    radar: "red",
    norma: "Unidad II — Cátedra",
    statementHtml: "Según la definición de la cátedra, cuando una herramienta cae desde 4 metros a centímetros de un operario sin provocarle lesión ni daño alguno, debe registrarse como Accidente de Trabajo leve.",
    answer: false,
    radarTrap: "FALSO. Regla fija de cátedra: SIN LESIÓN NO ES ACCIDENTE. Es un INCIDENTE (y el 3° Axioma advierte que la suma de incidentes desencadena el accidente)."
  },
  {
    id: "tf-u2-2",
    unidad: "U2",
    radar: "red",
    norma: "5 Axiomas de la Seguridad",
    statementHtml: "De acuerdo con el 5° Axioma de la Seguridad, lo único verdaderamente imprevisible en un accidente es la gravedad o alcance final de la lesión.",
    answer: true,
    radarTrap: "VERDADERO. El accidente en sí NO es casualidad (1° Axioma: son causados) y es multicausal (2°), pero una vez desencadenado, el tamaño de la lesión (5°) es imprevisible."
  },
  {
    id: "tf-u2-3",
    unidad: "U2",
    radar: "yellow",
    norma: "Causas Básicas vs Inmediatas",
    statementHtml: "Que un departamento de compras adquiera protectores auditivos baratos sin certificación IRAM/Sello S y que el supervisor apure el ritmo de producción son Causas Inmediatas del tipo 'Acto Inseguro'.",
    answer: false,
    radarTrap: "FALSO. Compras inadecuadas y presión sobre el ritmo de producción son CAUSAS BÁSICAS (Factores del Trabajo / Fallas de Control de Gerencia). El Acto Inseguro es la conducta inmediata observable del trabajador en el puesto."
  },
  {
    id: "tf-u2-4",
    unidad: "U2",
    radar: "yellow",
    norma: "Res. SRT 743/03",
    statementHtml: "La Res. SRT 743/03 crea el Registro Nacional para la Prevención de Accidentes Industriales Mayores, aplicable a establecimientos con sustancias peligrosas del Anexo I susceptibles de emitir, incendiarse o explotar afectando dentro o fuera de la planta.",
    answer: true,
    radarTrap: "VERDADERO. Las empresas alcanzadas deben inscribirse por medio de su ART en el Registro Nacional de la Res. 743/03."
  },

  // ================= UNIDAD III — RIESGO ELÉCTRICO E ILUMINACIÓN =================
  {
    id: "tf-u3-1",
    unidad: "U3",
    radar: "red",
    norma: "Dec. 351/79 Anexo VI — Dispositivos",
    statementHtml: "En un tablero eléctrico domiciliario o industrial, el interruptor termomagnético protege a las personas contra electrocución por contacto indirecto cuando hay una fuga a tierra menor a 30 mA.",
    answer: false,
    radarTrap: "FALSO (Trampa clásica). La térmica protege la INSTALACIÓN/CABLES contra cortocircuitos y sobrecargas; quien protege a las PERSONAS ante fugas de corriente (≤ 30 mA) es el Interruptor Diferencial (ID)."
  },
  {
    id: "tf-u3-2",
    unidad: "U3",
    radar: "red",
    norma: "Tableros 3F + N",
    statementHtml: `Para que un tablero trifásico 3F + N esté correctamente dimensionado, el amperaje nominal del Interruptor Diferencial debe cumplir ${mathInline(`${sym("I", "n, ID")} &le; ${sym("I", "n, TG")}`)} y su sensibilidad debe ser de 300 mA.`,
    answer: false,
    radarTrap: `FALSO (doble trampa). El diferencial debe soportar IGUAL O MAYOR amperaje que la Térmica General (${mathInline(`${sym("I", "n, ID")} &ge; ${sym("I", "n, TG")}`)}) y su sensibilidad para proteger personas debe ser &le; 30 mA (300 mA es mortal/solo contra incendio).`
  },
  {
    id: "tf-u3-3",
    unidad: "U3",
    radar: "red",
    norma: "Tableros 3F + N — Corte Omnipolar",
    statementHtml: "En una instalación trifásica con Neutro (3F + N), basta con instalar llaves termomagnéticas tripolares (3P) siempre que el conductor Neutro celeste pase directo sin interrumpirse junto con el PE.",
    answer: false,
    radarTrap: "FALSO (Modelo 2026 Punto 5). En circuitos 3F + N todas las llaves (TG, ID y TS) deben ser tetrapolares (4P) para cortar también el Neutro. El único que NUNCA se corta y va directo a Masa/Jabalina es el PE."
  },
  {
    id: "tf-u3-4",
    unidad: "U3",
    radar: "red",
    norma: "5 Reglas de Oro — Consignación",
    statementHtml: "Colocar candado de bloqueo LOTO y tarjeta de advertencia sobre el seccionador ya habilita de forma segura al técnico a tocar los conductores sin necesidad de verificar ausencia de tensión ni poner a tierra.",
    answer: false,
    radarTrap: "FALSO. Bloquear solamente NO habilita. Consignar exige las 5 Reglas de Oro en orden: 1) Corte visible, 2) Bloqueo/LOTO, 3) Verificar ausencia de tensión, 4) PAT y cortocircuito, 5) Señalizar."
  },
  {
    id: "tf-u3-5",
    unidad: "U3",
    radar: "red",
    norma: "Factores de Daño Eléctrico y Tensión",
    statementHtml: "La gravedad del choque eléctrico depende principalmente del voltaje, mientras que la corriente entre 51 y 200 mA suele ser inocua si se toca con tensión de 220 V.",
    answer: false,
    radarTrap: "FALSO. Lo que mata es la INTENSIDAD (corriente en mA) junto al tiempo y recorrido por el cuerpo: entre 51 y 200 mA provoca fibrilación ventricular (fatal). La tensión de seguridad en ambientes húmedos/conductores es 24 V (MBT ≤ 50 V)."
  },
  {
    id: "tf-u3-6",
    unidad: "U3",
    radar: "red",
    norma: "IRAM 2183 + Res. 900/15",
    statementHtml: "Según la norma IRAM 2183, los colores reglamentarios en 3F + N son L1 marrón, L2 negro, L3 rojo, Neutro celeste y PE verde-amarillo, y la resistencia de puesta a tierra debe ser menor a 10 Ω.",
    answer: true,
    radarTrap: "VERDADERO. Cuidado en las variantes de examen con L3 gris (mal), N negro (mal) o PE azul (mal) o R > 10 Ω."
  },
  {
    id: "tf-u3-7",
    unidad: "U3",
    radar: "red",
    norma: "Res. SRT 84/12 — Uniformidad",
    statementHtml: `Para verificar la uniformidad luminosa en la Res. SRT 84/12 debe cumplirse que el valor mínimo medido sea mayor o igual que la mitad de la iluminancia exigida legalmente (${mathInline(`${sym("E", "mín")} &ge; ${frac(sym("E", "req"), "2")}`)}).`,
    answer: false,
    radarTrap: `FALSO (Trampa fina). La uniformidad compara ${mathInline(sym("E", "mín"))} contra la mitad de la ILUMINANCIA MEDIA MEDIDA (${mathInline(`${sym("E", "mín")} &ge; ${frac(sym("E", "media"), "2")}`)}), NO contra ${mathInline(frac(sym("E", "req"), "2"))}.`
  },
  {
    id: "tf-u3-8",
    unidad: "U3",
    radar: "red",
    norma: "Res. SRT 84/12 — Altura útil",
    statementHtml: `Si el enunciado informa únicamente la altura total del techo (${mathInline(`${sym("h", "techo")} = 3,20 m`)}) y no aclara la altura sobre el plano de trabajo, debe usarse directamente 3,20 m para calcular el índice ${mathInline(sym("x"))}.`,
    answer: false,
    radarTrap: `FALSO (Ejercicio trampa D5). Debe restarse la altura estándar del plano de trabajo (0,80 m): ${mathInline(`${sym("h", "lum")} = ${sym("h", "techo")} &minus; 0,80 m = 2,40 m`)}.`
  },
  {
    id: "tf-u3-9",
    unidad: "U3",
    radar: "yellow",
    norma: "Dec. 351/79 Art. 76 + Magnitudes",
    statementHtml: "La iluminancia (E) se mide en lúmenes con luxómetro y la iluminación de emergencia reglamentaria debe asegurar al menos 30 lux medidos a 0,80 m del suelo.",
    answer: false,
    radarTrap: "FALSO (Trampa de unidades). La segunda parte (30 lux a 0,80 m) es cierta, pero la Iluminancia (E) se mide en LUX (lx), NO en lúmenes (lm, que es el flujo luminoso Φ)."
  },
  {
    id: "tf-u3-10",
    unidad: "U3",
    radar: "yellow",
    norma: "IRAM 10005 y 2507",
    statementHtml: "Según IRAM 10005, el color azul indica obligación (ej. uso obligatorio de casco o protección ocular), mientras que el verde indica condición segura o salida de emergencia.",
    answer: true,
    radarTrap: "VERDADERO. Rojo = prohibición/incendio; Amarillo = precaución; Azul = obligación; Verde = seguridad/evacuación."
  },

  // ================= UNIDAD IV — MECÁNICO, QUÍMICO, INCENDIOS, EVACUACIÓN =================
  {
    id: "tf-u4-1",
    unidad: "U4",
    radar: "red",
    norma: "Riesgo Mecánico — Dispositivos",
    statementHtml: "En una prensa o guillotina con mando bimanual, basta con exigir que el operario use guantes de cuero y firme el procedimiento seguro en lugar de instalar resguardo o dispositivo de enclavamiento.",
    answer: false,
    radarTrap: "FALSO (Modelo 2026 Punto 6). El EPP nunca reemplaza al resguardo físico ni al dispositivo de seguridad (enclavamiento, mando bimanual, barrera óptica); además usar guantes cerca de ejes rotativos puede generar atrapamiento."
  },
  {
    id: "tf-u4-2",
    unidad: "U4",
    radar: "yellow",
    norma: "Riesgo Químico — CMP y O2",
    statementHtml: "El valor CMP-CPT indica una concentración máxima que puede superarse durante toda la jornada de 8 horas mientras el promedio semanal sea inferior al límite.",
    answer: false,
    radarTrap: "FALSO. CMP-CPT (Cortos Períodos de Tiempo) es un límite para exposiciones breves de hasta 15 minutos, máximo 4 veces por día y con al menos 60 min entre ellas. El CMP-C (Techo) no puede superarse en ningún instante."
  },
  {
    id: "tf-u4-3",
    unidad: "U4",
    radar: "yellow",
    norma: "Res. SRT 801/15 (SGA)",
    statementHtml: "Bajo el Sistema Globalmente Armonizado (SGA), todo producto químico peligroso debe contar con etiqueta con pictogramas (rombo blanco de borde rojo) y Ficha de Datos de Seguridad (FDS) de 16 secciones accesible en el puesto.",
    answer: true,
    radarTrap: "VERDADERO. La FDS siempre debe estar en idioma castellano/local al alcance del trabajador expuesto."
  },
  {
    id: "tf-u4-4",
    unidad: "U4",
    radar: "red",
    norma: "Dec. 351/79 Anexo VII — Fuego",
    statementHtml: "Para extinguir un incendio en un tablero eléctrico energizado (Clase C) debe utilizarse matafuego de Agua Presurizada o Espuma (AFFF) en chorro pleno para enfriar más rápido.",
    answer: false,
    radarTrap: "FALSO. En Clase C (equipos eléctricos bajo tensión) el agua y la espuma conducen electricidad (riesgo de electrocución). Se usa CO₂ (Anhídrido Carbónico) o Polvo Químico Seco ABC / Haloclean."
  },
  {
    id: "tf-u4-5",
    unidad: "U4",
    radar: "red",
    norma: "Dec. 351/79 Anexo VII — Dotación e Hidrantes",
    statementHtml: "Un sector comercial (Riesgo 3) de 1.150 m² en planta baja requiere un mínimo de 6 matafuegos y exige obligatoriamente Red de Hidrantes por Condición E4 (> 1.000 m²).",
    answer: true,
    radarTrap: `VERDADERO. ${mathInline(`${ceilBox(frac("1150", "200"))} = 6`)} matafuegos, y Comercio R3 &gt; 1.000 m² en PB (o Ind/Dep R3 &gt; 600 m² en E3) exige Red de Hidrantes.`
  },
  {
    id: "tf-u4-6",
    unidad: "U4",
    radar: "red",
    norma: "Evacuación — Unidades de Ancho de Salida",
    statementHtml: `El cálculo de unidades de ancho de salida es ${mathInline(`${sym("n")} = ${frac(sym("N"), "100")}`)}, siendo 1 u.a.s. (0,55 m) el mínimo legal permitido en todo edificio nuevo.`,
    answer: false,
    radarTrap: `FALSO. En todo edificio nuevo el mínimo legal obligatorio es de 2 u.a.s. (equivalentes a 1,10 m), aunque el cálculo ${mathInline(`${sym("n")} = ${frac(sym("N"), "100")}`)} dé menor a 2.`
  },

  // ================= UNIDAD V — RUIDO, VIBRACIONES, CARGA TÉRMICA =================
  {
    id: "tf-u5-1",
    unidad: "U5",
    radar: "red",
    norma: "Res. 295/03 Anexo V — Ruido",
    statementHtml: "Si el nivel sonoro sube de 85 dBA a 88 dBA (+3 dBA), el tiempo máximo de exposición diaria sin protección se reduce a la mitad (de 8 horas a 4 horas).",
    answer: true,
    radarTrap: "VERDADERO. Por escala logarítmica, cada +3 dBA duplica la energía acústica y reduce a la mitad el tiempo límite (85→8h, 88→4h, 91→2h, 94→1h)."
  },
  {
    id: "tf-u5-2",
    unidad: "U5",
    radar: "red",
    norma: "Dec. 351/79 Art. 87 — Ruido",
    statementHtml: "Cuando un puesto de trabajo registra un NSCE de 91 dBA en jornada de 8 horas, la primera medida obligatoria que marca la ley es entregar protectores auditivos antes que estudiar controles de ingeniería.",
    answer: false,
    radarTrap: "FALSO (Modelo 2026 Punto 4). El Art. 87 exige actuar primero sobre la fuente y el medio (controles de ingeniería, encapsulamiento, mantenimiento), luego administrativos (rotación) y recién como último recurso/complemento los protectores auditivos."
  },
  {
    id: "tf-u5-3",
    unidad: "U5",
    radar: "red",
    norma: "Res. 295/03 Anexo III — TGBH",
    statementHtml: `Para calcular el índice TGBH en un ambiente interior sin carga solar se utiliza la fórmula ${mathInline(`TGBH = 0,7${sym("T", "BH")} + 0,2${sym("T", "G")} + 0,1${sym("T", "BS")}`)}.`,
    answer: false,
    radarTrap: `FALSO. Esa es la fórmula de EXTERIORES CON SOL. En interiores o sin carga solar se usa ${mathInline(`TGBH = 0,7${sym("T", "BH")} + 0,3${sym("T", "G")}`)} (no interviene ${mathInline(sym("T", "BS"))}).`
  },
  {
    id: "tf-u5-4",
    unidad: "U5",
    radar: "yellow",
    norma: "Res. 295/03 Anexo III — Tensión Térmica",
    statementHtml: "La sudoración profusa sostenida durante horas y una frecuencia cardíaca que supera (180 − edad) latidos/min son indicadores fisiológicos de tensión térmica que obligan a suspender la exposición.",
    answer: true,
    radarTrap: `VERDADERO (Pregunta exacta de 2do Parcial 2024). También obligan a parar ${mathInline(`${sym("T", "int")} &gt; 38,5 &deg;C`)} (aclimatado) o &gt; 38 &deg;C (no aclimatado).`
  },
  {
    id: "tf-u5-5",
    unidad: "U5",
    radar: "yellow",
    norma: "Res. 295/03 Anexo V — Vibraciones",
    statementHtml: "La vibración de cuerpo entero (VCE) presenta su banda crítica de resonancia humana longitudinal vertical (eje Z) entre 4 y 8 Hz y puede producir lumbalgias y hernias discales.",
    answer: true,
    radarTrap: "VERDADERO. En ejes transversales (X, Y) la resonancia crítica es 1–2 Hz; en mano-brazo (VMB) genera síndrome de dedo blanco / Raynaud."
  },

  // ================= UNIDAD VI Y VII — VENTILACIÓN, ERGONOMÍA, 311/03, 911/96 =================
  {
    id: "tf-u6-1",
    unidad: "U6",
    radar: "yellow",
    norma: "Dec. 351/79 Cap. XI — Presurización",
    statementHtml: `Una cabina de pintura con solventes tóxicos debe mantenerse con Presión Positiva (${mathInline(`${sym("P", "int")} &gt; ${sym("P", "ext")}`)}) para impedir que los vapores contaminantes escapen al taller contiguo.`,
    answer: false,
    radarTrap: `FALSO. Para confinar contaminantes adentro y proteger el exterior se usa PRESIÓN NEGATIVA (${mathInline(`${sym("P", "int")} &lt; ${sym("P", "ext")}`)} con extracción filtrada). La presión positiva protege el interior (ej. quirófanos o salas limpias).`
  },
  {
    id: "tf-u6-2",
    unidad: "U6",
    radar: "white",
    norma: "Res. SRT 295/03 Anexo I y Res. 886/15",
    statementHtml: "En el puesto informático (PVD), el borde superior del monitor debe ubicarse muy por encima de la línea horizontal de visión para obligar a extender el cuello y descargar la zona lumbar.",
    answer: false,
    radarTrap: "FALSO. El borde superior del monitor debe quedar A LA ALTURA DE LOS OJOS (o levemente por debajo), a 50–70 cm de distancia, con antebrazos a ~90°."
  },
  {
    id: "tf-u7-1",
    unidad: "U7",
    radar: "yellow",
    norma: "Res. SRT 311/03 (Telecomunicaciones)",
    statementHtml: "Cuando un técnico en telecomunicaciones trabaja sobre fibra óptica o cable coaxil en un poste compartido con líneas eléctricas de media tensión (13,2 kV), puede ignorar las distancias de seguridad eléctricas porque la fibra no conduce corriente.",
    answer: false,
    radarTrap: "FALSO (Oral Dic 2025). En tendidos aéreos compartidos rige la distancia mínima de seguridad de la TENSIÓN MÁS ELEVADA presente en el apoyo (0,80 m hasta 33 kV; 1,50 m hasta 132 kV) y está prohibido usar escaleras metálicas."
  },
  {
    id: "tf-u7-2",
    unidad: "U7",
    radar: "yellow",
    norma: "Dec. 911/96 (Construcción)",
    statementHtml: "Toda tarea en altura a partir de 2 metros de diferencia de nivel exige barandas perimetrales (1,00 m + 0,50 m + rodapié de 15 cm), redes de seguridad o arnés completo con cabo de vida anclado a punto fijo independiente.",
    answer: true,
    radarTrap: "VERDADERO. Y en escaleras portátiles: relación de inclinación 1:4 y deben sobrepasar al menos 1 metro el punto superior de desembarco."
  }
];
