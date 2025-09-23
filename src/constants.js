export const OCEAN_DATA = [
  // Atlantic Ocean
  {
    id: 1,
    species: "Cod",
    coords: [59.9, -6.2],
    temperature: 8,
    salinity: 34.5,
  },
  {
    id: 2,
    species: "Haddock",
    coords: [57.7, -4.5],
    temperature: 9,
    salinity: 34.8,
  },
  {
    id: 3,
    species: "Plankton",
    coords: [45.0, -30.0],
    temperature: 15,
    salinity: 35.5,
  },
  {
    id: 4,
    species: "Tuna",
    coords: [25.0, -50.0],
    temperature: 22,
    salinity: 36.0,
  },
  {
    id: 5,
    species: "Whale",
    coords: [66.5, -30.0],
    temperature: 2,
    salinity: 33.0,
  },
  {
    id: 6,
    species: "Krill",
    coords: [-55.0, -40.0],
    temperature: -1,
    salinity: 34.0,
  },
  {
    id: 7,
    species: "Mackerel",
    coords: [40.7, -73.9],
    temperature: 12,
    salinity: 32.5,
  },

  // Pacific Ocean
  {
    id: 8,
    species: "Salmon",
    coords: [55.0, -140.0],
    temperature: 7,
    salinity: 32.0,
  },
  {
    id: 9,
    species: "Tuna",
    coords: [5.0, -120.0],
    temperature: 28,
    salinity: 34.5,
  },
  {
    id: 10,
    species: "Sea Otter",
    coords: [36.6, -121.9],
    temperature: 14,
    salinity: 33.5,
  },
  {
    id: 11,
    species: "Plankton",
    coords: [-10.0, -150.0],
    temperature: 25,
    salinity: 35.0,
  },
  {
    id: 12,
    species: "Dolphin",
    coords: [21.3, -157.8],
    temperature: 26,
    salinity: 34.8,
  },
  {
    id: 13,
    species: "Shark",
    coords: [-27.4, 153.0],
    temperature: 24,
    salinity: 35.6,
  },
  {
    id: 14,
    species: "Whale",
    coords: [-41.2, 174.7],
    temperature: 16,
    salinity: 34.9,
  },

  // Indian Ocean
  {
    id: 15,
    species: "Tuna",
    coords: [-10.0, 80.0],
    temperature: 29,
    salinity: 34.0,
  },
  {
    id: 16,
    species: "Dolphin",
    coords: [12.9, 74.8],
    temperature: 28,
    salinity: 33.5,
  },
  {
    id: 17,
    species: "Plankton",
    coords: [-25.0, 60.0],
    temperature: 26,
    salinity: 35.2,
  },
  {
    id: 18,
    species: "Shark",
    coords: [-20.2, 57.5],
    temperature: 25,
    salinity: 35.8,
  },

  // Arctic Ocean
  {
    id: 19,
    species: "Cod",
    coords: [75.0, 20.0],
    temperature: 1,
    salinity: 34.2,
  },
  {
    id: 20,
    species: "Whale",
    coords: [80.0, -10.0],
    temperature: 0,
    salinity: 33.8,
  },
  {
    id: 21,
    species: "Krill",
    coords: [72.0, -80.0],
    temperature: -1.5,
    salinity: 32.5,
  },

  // Southern Ocean
  {
    id: 22,
    species: "Krill",
    coords: [-65.0, 0.0],
    temperature: -1.8,
    salinity: 34.1,
  },
  {
    id: 23,
    species: "Whale",
    coords: [-70.0, -100.0],
    temperature: -1,
    salinity: 34.3,
  },
  {
    id: 24,
    species: "Plankton",
    coords: [-60.0, 120.0],
    temperature: 0,
    salinity: 33.9,
  },
  {
    id: 25,
    species: "Cod",
    coords: [35.6, 139.6],
    temperature: 18,
    salinity: 34.7,
  },
  {
    id: 26,
    species: "Salmon",
    coords: [47.6, -122.3],
    temperature: 11,
    salinity: 31.0,
  },
  {
    id: 27,
    species: "Mackerel",
    coords: [51.5, -0.1],
    temperature: 10,
    salinity: 35.0,
  },
];

export const ALL_SPECIES = [
  ...new Set(OCEAN_DATA.map((d) => d.species)),
].sort();
export const TEMP_RANGE = { MIN: -2, MAX: 35 };
export const SALINITY_RANGE = { MIN: 30, MAX: 37 };
