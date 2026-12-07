import { formatPlace, formatNumber } from "../utils/text.js";

const $ = (id) => document.getElementById(id);

// textContent (no innerHTML) evita inyectar HTML con datos externos
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function showMessage(text, type = "error") {
  const box = $("message");
  box.textContent = text;
  box.className = `message ${type}`;
  box.hidden = false;
}

export function hideMessage() {
  $("message").hidden = true;
}

export function setLoading(isLoading) {
  const button = $("search-btn");
  button.disabled = isLoading;
  button.textContent = isLoading ? "Buscando..." : "Buscar";
  if (isLoading) showMessage("Cargando información del clima...", "info");
  else if ($("message").classList.contains("info")) hideMessage(); // no borra errores
}

export function renderUnit(unit) {
  document.querySelectorAll("[data-unit]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.unit === unit);
  });
}

function detail(label, value) {
  const p = el("p", "detail");
  p.append(el("strong", "", `${label} `), value);
  return p;
}

export function renderWeather(city, weather) {
  const card = $("weather");
  card.replaceChildren(
    el("h2", "", city.name),
    el("p", "muted", formatPlace(city)),
    el("p", "temp", `${weather.temperature} ${weather.unitLabel}`),
    el("p", "", weather.description),
    detail("Viento:", `${formatNumber(weather.windSpeed)} ${weather.windUnit}`),
    detail("Hora de la medición:", weather.time)
  );
  card.hidden = false;
}

export function renderResults(cities, onPick) {
  const list = el("ul", "results");
  cities.forEach((city) => {
    const button = el("button", "result-btn");
    button.type = "button";
    button.append(el("strong", "", city.name), el("span", "muted", formatPlace(city)));
    button.addEventListener("click", () => onPick(city));
    const item = el("li");
    item.append(button);
    list.append(item);
  });
  const box = $("results");
  box.replaceChildren(el("h2", "", "Selecciona la ciudad"), list);
  box.hidden = false;
}

export function hideResults() {
  $("results").hidden = true;
}

export function renderHistory(items, { onSelect, onRemove }) {
  const list = $("history");
  if (items.length === 0) {
    list.replaceChildren(el("li", "muted", "Aún no hay búsquedas."));
    return;
  }
  list.replaceChildren(...items.map((city) => {
    const select = el("button", "link-btn", [city.name, city.country].filter(Boolean).join(", "));
    select.type = "button";
    select.addEventListener("click", () => onSelect(city));
    const remove = el("button", "remove-btn", "Eliminar");
    remove.type = "button";
    remove.addEventListener("click", () => onRemove(city.id));
    const item = el("li");
    item.append(select, remove);
    return item;
  }));
}
