/**
 * Persistencia local segura (localStorage) para configuración e historial de práctica.
 */

const SETTINGS_KEY = "hys_sim_settings_v1";
const STATS_KEY = "hys_sim_stats_v1";

const DEFAULT_SETTINGS = {
  programScope: "MODELO_2026", // 'MODELO_2026' | 'FULL_U1_U7'
  radarFilter: "ALL",          // 'ALL' | 'red' | 'yellow' | 'white'
  examDurationMinutes: 90
};

const DEFAULT_STATS = {
  tfAnswered: 0,
  tfCorrect: 0,
  defAnswered: 0,
  defCorrect: 0,
  drillsSolved: 0,
  examHistory: [] // { dateIso, scope, score, passed, breakdown }
};

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { ...fallback };
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return { ...fallback };
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn("[Storage] No se pudo escribir en localStorage:", err);
  }
}

export const storage = {
  getSettings() {
    return safeRead(SETTINGS_KEY, DEFAULT_SETTINGS);
  },

  saveSettings(settings) {
    safeWrite(SETTINGS_KEY, settings);
  },

  getStats() {
    return safeRead(STATS_KEY, DEFAULT_STATS);
  },

  saveStats(stats) {
    safeWrite(STATS_KEY, stats);
  },

  resetStats() {
    safeWrite(STATS_KEY, DEFAULT_STATS);
    return { ...DEFAULT_STATS };
  }
};
