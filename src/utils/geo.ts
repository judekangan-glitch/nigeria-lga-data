import { Coordinates } from "../types";

/**
 * Haversine formula — returns distance in km between two coordinate points.
 */
export function haversineDistance(a: Coordinates, b: Coordinates): number {
  const R = 6371; // Earth radius in km
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h =
    sinDLat * sinDLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinDLng * sinDLng;
  return R * 2 * Math.asin(Math.sqrt(h));
}

function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Normalizes a string for fuzzy matching — trims, lowercases,
 * and strips common suffixes like "lga".
 */
export function normalize(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\blga\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
