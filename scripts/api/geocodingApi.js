import { CONFIG } from "../config.js";

export async function searchCities(name) {
  const params = new URLSearchParams({
    name,
    count: CONFIG.MAX_RESULTS,
    language: "es",
    format: "json"
  });
  const response = await fetch(`${CONFIG.GEOCODING_URL}?${params}`);
  if (!response.ok) throw new Error(`Geocodificación falló: ${response.status}`);
  const data = await response.json();
  return data.results ?? []; // si no hay coincidencias la API omite "results"
}
