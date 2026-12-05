import { CONFIG } from "../config.js";

export function isValidQuery(text) {
  return text.trim().length >= CONFIG.MIN_QUERY_LENGTH;
}

export function formatPlace(city) {
  return [city.region, city.country].filter(Boolean).join(", ");
}

const numberFormat = new Intl.NumberFormat("es", { maximumFractionDigits: 1 });
export const formatNumber = (n) => numberFormat.format(n);
