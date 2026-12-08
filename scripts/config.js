export const CONFIG = {
  GEOCODING_URL: "https://geocoding-api.open-meteo.com/v1/search",
  WEATHER_URL: "https://api.open-meteo.com/v1/forecast",
  MIN_QUERY_LENGTH: 2,
  MAX_RESULTS: 10,
  MAX_HISTORY: 5,
  DEFAULT_UNIT: "celsius",
  UNITS: { celsius: "°C", fahrenheit: "°F" },
  STORAGE_KEYS: { HISTORY: "clima.historial", UNIT: "clima.unidad", COUNTS: "clima.contador" },
  UNKNOWN_WEATHER: "Estado del clima desconocido",
  WEATHER_CODES: {
    0: "Cielo despejado", 1: "Mayormente despejado", 2: "Parcialmente nublado", 3: "Nublado",
    45: "Niebla", 48: "Niebla",
    51: "Llovizna ligera", 53: "Llovizna moderada", 55: "Llovizna intensa",
    56: "Llovizna helada ligera", 57: "Llovizna helada intensa",
    61: "Lluvia ligera", 63: "Lluvia moderada", 65: "Lluvia fuerte",
    66: "Lluvia helada ligera", 67: "Lluvia helada fuerte",
    71: "Nevada ligera", 73: "Nevada moderada", 75: "Nevada fuerte", 77: "Granos de nieve",
    80: "Chubascos ligeros", 81: "Chubascos moderados", 82: "Chubascos violentos",
    85: "Chubascos de nieve ligeros", 86: "Chubascos de nieve fuertes",
    95: "Tormenta eléctrica",
    96: "Tormenta eléctrica con granizo ligero", 99: "Tormenta eléctrica con granizo fuerte"
  }
};
