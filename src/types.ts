export type GeopoliticalZone =
  | "North Central"
  | "North East"
  | "North West"
  | "South East"
  | "South South"
  | "South West";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface LGA {
  /** Unique slug e.g. "plateau-langtang-north" */
  id: string;
  /** Human-readable name e.g. "Langtang North" */
  name: string;
  /** State name e.g. "Plateau" */
  state: string;
  /** One of Nigeria's six geopolitical zones */
  geopoliticalZone: GeopoliticalZone;
  /** Approximate centroid coordinates */
  coordinates: Coordinates;
}

export interface LGAWithBoundary extends LGA {
  /** GeoJSON Feature boundary (loaded separately) */
  boundary: GeoJSONFeature;
}

export interface GeoJSONFeature {
  type: "Feature";
  properties: Record<string, unknown>;
  geometry: {
    type: string;
    coordinates: unknown;
  };
}

export interface NearestLGAResult {
  lga: LGA;
  /** Distance in km */
  distanceKm: number;
}
