/**
 * Ensamblador de Modelos de Final HyS UCASAL (100 puntos, corte 60/100).
 * Replica la estructura exacta del Modelo 2026 y soporta rotación completa U1–U7.
 */
import {
  genTE,
  genMatrizPG,
  genIluminacion,
  genRuido,
  genElectrico3FN,
  genIncendioYEvacuacion,
  genVentilacionYTGBH
} from "./generators.js";
import { TF_QUESTIONS } from "./questions-tf.js";
import { DEFINITION_QUESTIONS } from "./questions-definitions.js";
import { shuffleArray, prepareShuffledDefinition } from "../components/quiz-renderer.js";
import { createEmptyAnswerState, evaluateProblem } from "../components/drill-renderer.js";
import { computeExamScore } from "../core/grader.js";

function sample(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function createEmptyExamAnswers(exam) {
  const answers = {};
  exam.points.forEach((pt) => {
    if (pt.kind === "compound_legal") {
      answers[pt.id] = {
        problem: createEmptyAnswerState(),
        defChoice: null
      };
    } else if (pt.kind === "problem") {
      answers[pt.id] = createEmptyAnswerState();
    } else if (pt.kind === "def_pair") {
      answers[pt.id] = [null, null];
    } else if (pt.kind === "compound_fire_tf") {
      answers[pt.id] = {
        problem: createEmptyAnswerState(),
        tfChoices: [null, null, null, null, null]
      };
    }
  });
  return answers;
}

export function buildFinalExamModel(programScope = "MODELO_2026") {
  const isFull = programScope === "FULL_U1_U7";

  // Punto 1 (15 pts): TE (10 pts) + 1 Definición U1 (5 pts)
  const u1Defs = DEFINITION_QUESTIONS.filter((d) => d.unidad === "U1");
  const p1Problem = genTE();
  const p1Def = prepareShuffledDefinition(sample(u1Defs));

  // Punto 2 (15 pts): Matriz P×G + Jerarquía + Paso C
  const p2Problem = genMatrizPG();

  // Punto 3 (15 pts): Iluminación Res. 84/12
  const p3Problem = genIluminacion();

  // Punto 4 (15 pts): Ruido (o rotación con Ventilación/TGBH en modo completo)
  const p4Problem = isFull && Math.random() < 0.45 ? genVentilacionYTGBH() : genRuido();

  // Punto 5 (15 pts): Riesgo Eléctrico 3F + N SVG
  const p5Problem = genElectrico3FN();

  // Punto 6 (10 pts): 2 Definiciones Anti-Obvias / Leyes (5 pts c/u)
  const defPool = isFull
    ? DEFINITION_QUESTIONS.filter((d) => d.id !== p1Def.id)
    : DEFINITION_QUESTIONS.filter((d) => d.id !== p1Def.id && ["U1", "U3", "U4", "U5"].includes(d.unidad));
  const p6Defs = shuffleArray(defPool).slice(0, 2).map(prepareShuffledDefinition);

  // Punto 7 (15 pts): Incendios / Evacuación (10 pts) + 5 V/F Capciosos (5 pts)
  const p7Problem = genIncendioYEvacuacion();
  const tfPool = isFull
    ? TF_QUESTIONS
    : TF_QUESTIONS.filter((q) => q.radar === "red" || ["U1", "U2", "U3", "U4", "U5"].includes(q.unidad));
  const p7Tfs = shuffleArray(tfPool).slice(0, 5);

  return {
    id: `exam-${Date.now()}`,
    createdAt: new Date().toISOString(),
    scope: programScope,
    totalMaxPoints: 100,
    points: [
      {
        id: "P1",
        number: 1,
        label: "P1 · Marco Legal y TE",
        title: "Punto 1 — Dec. 1338/96 (TE) y Normativa Legal",
        unidad: "U1",
        maxPoints: 15,
        kind: "compound_legal",
        problem: p1Problem,
        problemMax: 10,
        defItem: p1Def,
        defMax: 5
      },
      {
        id: "P2",
        number: 2,
        label: "P2 · Matriz P×G",
        title: "Punto 2 — Matriz P × G, Prioridad y Paso C",
        unidad: "U1–U2",
        maxPoints: 15,
        kind: "problem",
        problem: p2Problem
      },
      {
        id: "P3",
        number: 3,
        label: "P3 · Iluminación",
        title: "Punto 3 — Iluminación (Res. SRT 84/12)",
        unidad: "U3",
        maxPoints: 15,
        kind: "problem",
        problem: p3Problem
      },
      {
        id: "P4",
        number: 4,
        label: `P4 · ${p4Problem.topicKey === "ruido" ? "Ruido" : "Vent./TGBH"}`,
        title: `Punto 4 — ${p4Problem.title}`,
        unidad: p4Problem.unidad,
        maxPoints: 15,
        kind: "problem",
        problem: p4Problem
      },
      {
        id: "P5",
        number: 5,
        label: "P5 · Eléctrico 3F+N",
        title: "Punto 5 — Diagnóstico Tablero 3F + N",
        unidad: "U3",
        maxPoints: 15,
        kind: "problem",
        problem: p5Problem
      },
      {
        id: "P6",
        number: 6,
        label: "P6 · Definiciones",
        title: "Punto 6 — Definiciones y Leyes Anti-Obvias",
        unidad: "U1–U7",
        maxPoints: 10,
        kind: "def_pair",
        items: p6Defs
      },
      {
        id: "P7",
        number: 7,
        label: "P7 · Fuego + V/F",
        title: "Punto 7 — Incendios / Evacuación + V/F Capcioso",
        unidad: "U4 + Mix",
        maxPoints: 15,
        kind: "compound_fire_tf",
        problem: p7Problem,
        problemMax: 10,
        tfItems: p7Tfs,
        tfMax: 5
      }
    ]
  };
}

export function gradeFinalExam(exam, answers) {
  const sections = exam.points.map((pt) => {
    const ans = answers[pt.id];

    if (pt.kind === "compound_legal") {
      const probEval = evaluateProblem(pt.problem, ans.problem);
      const defOk = ans.defChoice === pt.defItem.shuffledCorrectIndex;
      const earned = Math.round((probEval.scoreRatio * pt.problemMax + (defOk ? pt.defMax : 0)) * 10) / 10;
      return {
        id: pt.id,
        number: pt.number,
        title: pt.title,
        maxPoints: pt.maxPoints,
        earnedPoints: earned,
        probEval,
        defOk
      };
    }

    if (pt.kind === "problem") {
      const probEval = evaluateProblem(pt.problem, ans);
      const earned = Math.round(probEval.scoreRatio * pt.maxPoints * 10) / 10;
      return {
        id: pt.id,
        number: pt.number,
        title: pt.title,
        maxPoints: pt.maxPoints,
        earnedPoints: earned,
        probEval
      };
    }

    if (pt.kind === "def_pair") {
      const itemResults = pt.items.map((defItem, idx) => ans[idx] === defItem.shuffledCorrectIndex);
      const earned = itemResults.reduce((acc, ok) => acc + (ok ? 5 : 0), 0);
      return {
        id: pt.id,
        number: pt.number,
        title: pt.title,
        maxPoints: pt.maxPoints,
        earnedPoints: earned,
        itemResults
      };
    }

    // compound_fire_tf
    const probEval = evaluateProblem(pt.problem, ans.problem);
    const tfResults = pt.tfItems.map((tf, idx) => ans.tfChoices[idx] === tf.answer);
    const tfEarned = tfResults.reduce((acc, ok) => acc + (ok ? 1 : 0), 0);
    const earned = Math.round((probEval.scoreRatio * pt.problemMax + tfEarned) * 10) / 10;
    return {
      id: pt.id,
      number: pt.number,
      title: pt.title,
      maxPoints: pt.maxPoints,
      earnedPoints: earned,
      probEval,
      tfResults
    };
  });

  const summary = computeExamScore(sections);
  return {
    ...summary,
    sections
  };
}
