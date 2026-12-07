import { CONFIG } from "../config.js";
import { readJSON, writeJSON } from "../utils/storage.js";

const { HISTORY, UNIT } = CONFIG.STORAGE_KEYS;

const isValidEntry = (c) =>
  c && c.id !== undefined && typeof c.name === "string" &&
  Number.isFinite(c.latitude) && Number.isFinite(c.longitude);

export function getHistory() {
  const data = readJSON(HISTORY, []);
  return Array.isArray(data) ? data.filter(isValidEntry).slice(0, CONFIG.MAX_HISTORY) : [];
}

export function addToHistory(city) {
  const others = getHistory().filter((c) => c.id !== city.id);
  const updated = [city, ...others].slice(0, CONFIG.MAX_HISTORY);
  writeJSON(HISTORY, updated);
  return updated;
}

export function removeFromHistory(id) {
  const updated = getHistory().filter((c) => c.id !== id);
  writeJSON(HISTORY, updated);
  return updated;
}

export function getUnit() {
  const unit = readJSON(UNIT, CONFIG.DEFAULT_UNIT);
  return Object.hasOwn(CONFIG.UNITS, unit) ? unit : CONFIG.DEFAULT_UNIT;
}

export function setUnit(unit) {
  writeJSON(UNIT, unit);
}
