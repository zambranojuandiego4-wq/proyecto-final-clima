import { CONFIG } from "../config.js";

export async function fetchForecast({ latitude, longitude }, unit) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: "temperature_2m,weather_code,wind_speed_10m",
    temperature_unit: unit,
    timezone: "auto" // devuelve la hora local de la ciudad, no la del navegador
  });
  const response = await fetch(`${CONFIG.WEATHER_URL}?${params}`);
  if (!response.ok) throw new Error(`Clima falló: ${response.status}`);
  return response.json();
}
