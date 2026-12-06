import { CONFIG } from "../config.js";
import { fetchForecast } from "../api/weatherApi.js";

export function describeWeather(code) {
  return CONFIG.WEATHER_CODES[code] ?? CONFIG.UNKNOWN_WEATHER;
}

export async function getCurrentWeather(city, unit) {
  const data = await fetchForecast(city, unit);
  const current = data.current;
  if (!current) throw new Error("Respuesta sin datos actuales");
  return {
    temperature: Math.round(current.temperature_2m),
    unitLabel: data.current_units.temperature_2m,
    windSpeed: current.wind_speed_10m,
    windUnit: data.current_units.wind_speed_10m,
    description: describeWeather(current.weather_code),
    time: current.time.split("T")[1] // "2026-12-03T14:00" -> "14:00", sin conversión de zona horaria
  };
}
