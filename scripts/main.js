import { CONFIG } from "./config.js";
import { findCities } from "./services/cityService.js";
import { getCurrentWeather } from "./services/weatherService.js";
import { getHistory, addToHistory, removeFromHistory, getUnit, setUnit } from "./services/storageService.js";
import { isValidQuery } from "./utils/text.js";
import * as ui from "./ui/render.js";
import { incrementCount, getRanking } from "./services/countService.js";

let unit = getUnit();
let currentCity = null;

const form = document.getElementById("search-form");
const input = document.getElementById("city-input");

async function withLoading(task) {
  ui.setLoading(true);
  try {
    await task();
  } catch (error) {
    console.error(error);
    ui.showMessage("No fue posible obtener el clima. Intenta de nuevo.");
  } finally {
    ui.setLoading(false);}
  }
async function showCity(city, countQuery = true) {
  const weather = await getCurrentWeather(city, unit);
  currentCity = city;
  ui.hideResults();
  ui.renderWeather(city, weather);
  refreshHistory(addToHistory(city));
  if (countQuery) incrementCount(city);
  ui.renderStats(getRanking());
}

function refreshHistory(items) {
  ui.renderHistory(items, {
    onSelect: (city) => withLoading(() => showCity(city)),
    onRemove: (id) => refreshHistory(removeFromHistory(id))
  });
}

async function handleSearch(event) {
  event.preventDefault();
  const query = input.value.trim();
  if (!isValidQuery(query)) {
    ui.showMessage(`Escribe al menos ${CONFIG.MIN_QUERY_LENGTH} caracteres.`);
    return;
  }
  await withLoading(async () => {
    const cities = await findCities(query);
    if (cities.length === 0) {
      ui.showMessage("No se encontró ninguna ciudad con ese nombre.");
      return;
    }
    if (cities.length === 1) return showCity(cities[0]);
    ui.renderResults(cities, (city) => withLoading(() => showCity(city)));
  });
}

async function handleUnitChange(newUnit) {
  unit = newUnit;
  setUnit(unit);
  ui.renderUnit(unit);
  if (currentCity) await withLoading(() => showCity(currentCity, false));
}

form.addEventListener("submit", handleSearch);
document.querySelectorAll("[data-unit]").forEach((btn) => {
  btn.addEventListener("click", () => handleUnitChange(btn.dataset.unit));
});

ui.renderUnit(unit);
refreshHistory(getHistory());
ui.renderStats(getRanking());
