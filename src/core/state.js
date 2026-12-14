/**
 * Store central reactivo de la aplicación.
 */
import { storage } from "./storage.js";

class AppState {
  constructor() {
    this.currentMode = "exam"; // 'exam' | 'tf' | 'definitions' | 'drills' | 'radar'
    this.settings = storage.getSettings();
    this.stats = storage.getStats();
    this.listeners = [];
  }

  setMode(newMode) {
    if (this.currentMode === newMode) return;
    this.currentMode = newMode;
    this.notify("mode-change", newMode);
  }

  updateSettings(partial) {
    this.settings = { ...this.settings, ...partial };
    storage.saveSettings(this.settings);
    this.notify("settings-change", this.settings);
  }

  recordAttempt(category, isCorrect) {
    if (category === "tf") {
      this.stats.tfAnswered += 1;
      if (isCorrect) this.stats.tfCorrect += 1;
    } else if (category === "def") {
      this.stats.defAnswered += 1;
      if (isCorrect) this.stats.defCorrect += 1;
    } else if (category === "drill" && isCorrect) {
      this.stats.drillsSolved += 1;
    }
    storage.saveStats(this.stats);
    this.notify("stats-change", this.stats);
  }

  recordExamResult(result) {
    this.stats.examHistory = [result, ...(this.stats.examHistory || [])].slice(0, 12);
    storage.saveStats(this.stats);
    this.notify("stats-change", this.stats);
  }

  pruneLegacyExams() {
    this.stats.examHistory = (this.stats.examHistory || []).filter(
      (h) => Boolean(h.snapshot && h.snapshot.exam && h.snapshot.grading)
    );
    storage.saveStats(this.stats);
    this.notify("stats-change", this.stats);
  }

  resetAllStats() {
    this.stats = storage.resetStats();
    this.notify("stats-change", this.stats);
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((fn) => fn !== listener);
    };
  }

  notify(event, payload) {
    this.listeners.forEach((fn) => fn(event, payload));
  }
}

export const appState = new AppState();
