import {
  getAll,
  getByState,
  getByName,
  getById,
  getByZone,
  getByCoordinates,
  getNearby,
  getStates,
  getZones,
  getLGACountByState,
} from "../src/index";

describe("getAll()", () => {
  it("returns exactly 774 LGAs", () => {
    expect(getAll().length).toBe(774);
  });

  it("each LGA has required fields", () => {
    const lgas = getAll();
    lgas.forEach((lga) => {
      expect(lga.id).toBeTruthy();
      expect(lga.name).toBeTruthy();
      expect(lga.state).toBeTruthy();
      expect(lga.geopoliticalZone).toBeTruthy();
      expect(typeof lga.coordinates.lat).toBe("number");
      expect(typeof lga.coordinates.lng).toBe("number");
    });
  });
});

describe("getByState()", () => {
  it("returns Plateau LGAs", () => {
    const result = getByState("Plateau");
    expect(result.length).toBeGreaterThan(10);
    expect(result.some((lga) => lga.name === "Langtang North")).toBe(true);
  });

  it("is case-insensitive", () => {
    expect(getByState("plateau").length).toBe(getByState("PLATEAU").length);
  });

  it("returns empty array for unknown state", () => {
    expect(getByState("Narnia")).toHaveLength(0);
  });
});

describe("getByName()", () => {
  it("finds Langtang North", () => {
    const result = getByName("Langtang North");
    expect(result).toHaveLength(1);
    expect(result[0].state).toBe("Plateau");
  });

  it("is case-insensitive", () => {
    expect(getByName("langtang north").length).toBe(
      getByName("Langtang North").length
    );
  });
});

describe("getById()", () => {
  it("finds by slug ID", () => {
    const lga = getById("plateau-langtang-north");
    expect(lga).toBeDefined();
    expect(lga?.name).toBe("Langtang North");
    expect(lga?.geopoliticalZone).toBe("North Central");
  });

  it("returns undefined for unknown ID", () => {
    expect(getById("mars-crater")).toBeUndefined();
  });
});

describe("getByZone()", () => {
  it("returns North Central LGAs", () => {
    const result = getByZone("North Central");
    expect(result.length).toBeGreaterThan(50);
    result.forEach((lga) => expect(lga.geopoliticalZone).toBe("North Central"));
  });
});

describe("getByCoordinates()", () => {
  it("returns a nearest LGA result with distanceKm", () => {
    const result = getByCoordinates(9.92, 8.89); // Jos area
    expect(result.lga).toBeDefined();
    expect(typeof result.distanceKm).toBe("number");
    expect(result.distanceKm).toBeGreaterThanOrEqual(0);
  });
});

describe("getNearby()", () => {
  it("returns requested number of nearby LGAs", () => {
    const result = getNearby(9.92, 8.89, 5);
    expect(result).toHaveLength(5);
    expect(result[0].distanceKm).toBeLessThanOrEqual(result[4].distanceKm);
  });
});

describe("getStates()", () => {
  it("returns 37 states (36 + FCT)", () => {
    expect(getStates().length).toBe(37);
  });
});

describe("getZones()", () => {
  it("returns 6 geopolitical zones", () => {
    expect(getZones()).toHaveLength(6);
  });
});

describe("getLGACountByState()", () => {
  it("returns counts for all states", () => {
    const counts = getLGACountByState();
    expect(counts["Kano"]).toBeGreaterThanOrEqual(40);
    expect(counts["Lagos"]).toBeGreaterThanOrEqual(20);
  });
});
