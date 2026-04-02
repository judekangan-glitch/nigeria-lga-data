import lgaData from "./data/lgas.json";
import { LGA, GeopoliticalZone, NearestLGAResult, Coordinates } from "./types";
import { haversineDistance, normalize } from "./utils/geo";

const allLGAs: LGA[] = lgaData as LGA[];

// ─── Core Queries ──────────────────────────────────────────────────────────

/**
 * Returns all 774 LGAs.
 */
export function getAll(): LGA[] {
  return allLGAs;
}

/**
 * Returns all LGAs in a given state (case-insensitive).
 *
 * @example
 * getByState("Plateau") // → [ { name: "Barkin Ladi", ... }, ... ]
 */
export function getByState(state: string): LGA[] {
  const q = normalize(state);
  return allLGAs.filter((lga) => normalize(lga.state) === q);
}

/**
 * Finds an LGA by exact name match (case-insensitive).
 * If multiple states have an LGA with the same name, all are returned.
 *
 * @example
 * getByName("Langtang North") // → [{ id: "plateau-langtang-north", ... }]
 */
export function getByName(name: string): LGA[] {
  const q = normalize(name);
  return allLGAs.filter((lga) => normalize(lga.name) === q);
}

/**
 * Finds an LGA by its unique slug ID.
 *
 * @example
 * getById("plateau-langtang-north") // → { name: "Langtang North", ... }
 */
export function getById(id: string): LGA | undefined {
  return allLGAs.find((lga) => lga.id === id.toLowerCase().trim());
}

/**
 * Returns all LGAs in a geopolitical zone.
 *
 * @example
 * getByZone("North Central") // → [ ... ]
 */
export function getByZone(zone: GeopoliticalZone): LGA[] {
  return allLGAs.filter((lga) => lga.geopoliticalZone === zone);
}

// ─── Geospatial Queries ─────────────────────────────────────────────────────

/**
 * Returns the LGA whose centroid is nearest to the given coordinates,
 * along with the distance in km.
 *
 * @example
 * getByCoordinates(9.8, 9.4)
 * // → { lga: { name: "Langtang North", ... }, distanceKm: 12.3 }
 */
export function getByCoordinates(lat: number, lng: number): NearestLGAResult {
  const point: Coordinates = { lat, lng };
  let nearest: LGA = allLGAs[0];
  let minDist = Infinity;

  for (const lga of allLGAs) {
    const dist = haversineDistance(point, lga.coordinates);
    if (dist < minDist) {
      minDist = dist;
      nearest = lga;
    }
  }

  return { lga: nearest, distanceKm: Math.round(minDist * 10) / 10 };
}

/**
 * Returns the N closest LGAs to a coordinate point.
 *
 * @example
 * getNearby(9.8, 9.4, 5) // → top 5 nearest LGAs with distances
 */
export function getNearby(
  lat: number,
  lng: number,
  limit = 5
): NearestLGAResult[] {
  const point: Coordinates = { lat, lng };
  return allLGAs
    .map((lga) => ({
      lga,
      distanceKm: Math.round(haversineDistance(point, lga.coordinates) * 10) / 10,
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}

// ─── Metadata Helpers ───────────────────────────────────────────────────────

/**
 * Returns the list of all 36 state names + FCT.
 */
export function getStates(): string[] {
  return [...new Set(allLGAs.map((lga) => lga.state))].sort();
}

/**
 * Returns all six geopolitical zone names.
 */
export function getZones(): GeopoliticalZone[] {
  return [
    "North Central",
    "North East",
    "North West",
    "South East",
    "South South",
    "South West",
  ];
}

/**
 * Returns a summary count of LGAs per state.
 */
export function getLGACountByState(): Record<string, number> {
  return allLGAs.reduce<Record<string, number>>((acc, lga) => {
    acc[lga.state] = (acc[lga.state] ?? 0) + 1;
    return acc;
  }, {});
}

// ─── Re-exports ─────────────────────────────────────────────────────────────
export type { LGA, GeopoliticalZone, NearestLGAResult, Coordinates } from "./types";
