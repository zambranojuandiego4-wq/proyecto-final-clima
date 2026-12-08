import { CONFIG } from "../config.js";
import { readJSON, writeJSON } from "../utils/storage.js";

const KEY = CONFIG.STORAGE_KEYS.COUNTS;

const isValidEntry = (e) =>
  e && typeof e.name === "string" && Number.isInteger(e.count) && e.count > 0;

export function getCounts() {
  const data = readJSON(KEY, {});
  if (data === null || typeof data !== "object" || Array.isArray(data)) return {};
  return Object.fromEntries(Object.entries(data).filter(([, entry]) => isValidEntry(entry)));
}

// Ordenado de mayor a menor: la posición 0 es la ciudad más consultada
export function getRanking(counts = getCounts()) {
  return Object.values(counts).sort((a, b) => b.count - a.count);
}

export function incrementCount(city) {
  const counts = getCounts();
  const previous = counts[city.id]?.count ?? 0;
  counts[city.id] = { name: city.name, country: city.country, count: previous + 1 };
  writeJSON(KEY, counts);
  return getRanking(counts);
}