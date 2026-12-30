// M10 — Cascading Location Hierarchy (State → City/LGA → Neighborhoods)

export interface LocationNode {
  state: string;
  cities: {
    cityLga: string;
    neighborhoods: string[];
    coords: { lat: number; lng: number };
  }[];
  mapPos: { x: number; y: number }; // Stylized Nigeria map pin coordinates (0..100)
}

export const LOCATIONS: LocationNode[] = [
  {
    state: "Lagos",
    mapPos: { x: 20, y: 74 },
    cities: [
      {
        cityLga: "Eti-Osa",
        neighborhoods: ["Lekki Phase 1", "Ikoyi", "Victoria Island", "Banana Island", "Chevron Drive", "Ikate", "Ajah"],
        coords: { lat: 6.4478, lng: 3.4723 },
      },
      {
        cityLga: "Ikeja",
        neighborhoods: ["Ikeja GRA", "Opebi", "Allen Avenue", "Alausa", "Maryland"],
        coords: { lat: 6.5965, lng: 3.3421 },
      },
      {
        cityLga: "Epe",
        neighborhoods: ["Epe Expressway", "Pokacreek", "Alaro City Corridor", "Ketupol"],
        coords: { lat: 6.5841, lng: 3.9833 },
      },
      {
        cityLga: "Ibeju-Lekki",
        neighborhoods: ["Eleko", "Awoyaya", "Sangotedo", "Lakowe", "Bogije"],
        coords: { lat: 6.4698, lng: 3.6015 },
      },
    ],
  },
  {
    state: "Abuja (FCT)",
    mapPos: { x: 52, y: 48 },
    cities: [
      {
        cityLga: "AMAC",
        neighborhoods: ["Maitama", "Asokoro", "Wuse II", "Katampe Extension", "Guzape", "Gwarinpa", "Jahi", "Life Camp"],
        coords: { lat: 9.0765, lng: 7.3986 },
      },
      {
        cityLga: "Bwari",
        neighborhoods: ["Kubwa", "Bwari Central", "Dutse"],
        coords: { lat: 9.2856, lng: 7.3765 },
      },
    ],
  },
  {
    state: "Rivers",
    mapPos: { x: 50, y: 83 },
    cities: [
      {
        cityLga: "Port Harcourt",
        neighborhoods: ["Old GRA", "New GRA", "Peter Odili Road", "Woji", "Rumuola"],
        coords: { lat: 4.8156, lng: 7.0498 },
      },
    ],
  },
  {
    state: "Ogun",
    mapPos: { x: 25, y: 66 },
    cities: [
      {
        cityLga: "Obafemi Owode",
        neighborhoods: ["Mowe", "Arepo", "Magboro", "Ibafo"],
        coords: { lat: 6.7204, lng: 3.4384 },
      },
      {
        cityLga: "Abeokuta South",
        neighborhoods: ["Ibara GRA", "Oke-Ilewo", "Kuto"],
        coords: { lat: 7.1475, lng: 3.3619 },
      },
    ],
  },
  {
    state: "Oyo",
    mapPos: { x: 27, y: 58 },
    cities: [
      {
        cityLga: "Ibadan North",
        neighborhoods: ["Bodija", "Samonda", "Agodi GRA", "Jericho"],
        coords: { lat: 7.4019, lng: 3.9173 },
      },
    ],
  },
  {
    state: "Enugu",
    mapPos: { x: 56, y: 69 },
    cities: [
      {
        cityLga: "Enugu North",
        neighborhoods: ["Independence Layout", "GRA Enugu", "New Haven", "Trans-Ekulu"],
        coords: { lat: 6.4584, lng: 7.5464 },
      },
    ],
  },
  {
    state: "Kano",
    mapPos: { x: 58, y: 24 },
    cities: [
      {
        cityLga: "Nassarawa",
        neighborhoods: ["Nassarawa GRA", "Bompai", "Tarauni"],
        coords: { lat: 12.0022, lng: 8.5919 },
      },
    ],
  },
];

export function getStates(): string[] {
  return LOCATIONS.map((l) => l.state);
}

export function getCitiesForState(state: string): string[] {
  return LOCATIONS.find((l) => l.state === state)?.cities.map((c) => c.cityLga) ?? [];
}

export function getNeighborhoods(state: string, cityLga: string): string[] {
  return (
    LOCATIONS.find((l) => l.state === state)?.cities.find((c) => c.cityLga === cityLga)
      ?.neighborhoods ?? []
  );
}

export function getDefaultCoords(state: string, cityLga: string): { lat: number; lng: number } {
  const found = LOCATIONS.find((l) => l.state === state)?.cities.find((c) => c.cityLga === cityLga);
  return found?.coords ?? { lat: 6.4541, lng: 3.3947 };
}

export function getStateMapPos(state: string): { x: number; y: number } {
  return LOCATIONS.find((l) => l.state === state)?.mapPos ?? { x: 40, y: 65 };
}
