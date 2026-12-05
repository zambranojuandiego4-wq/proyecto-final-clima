import { searchCities } from "../api/geocodingApi.js";

export async function findCities(query) {
  const results = await searchCities(query);
  return results.map((r) => ({
    id: r.id ?? `${r.latitude},${r.longitude}`,
    name: r.name,
    region: r.admin1 ?? "",
    country: r.country ?? "",
    latitude: r.latitude,
    longitude: r.longitude
  }));
}
