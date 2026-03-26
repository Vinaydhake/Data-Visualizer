export interface StateEmission {
  stateCode: string;
  name: string;
  countryCode: string;
  totalEmissions: number;
  emissionsPerCapita: number;
  rank: number;
  intensityLevel: "low" | "medium" | "high" | "very-high";
  population: number;
  sectors: { name: string; percentage: number; amount: number }[];
  latitude: number;
  longitude: number;
}

const stateEmissionsData: Record<string, StateEmission[]> = {
  USA: [
    {
      stateCode: "TX", name: "Texas", countryCode: "USA",
      totalEmissions: 745, emissionsPerCapita: 25.1, rank: 1,
      intensityLevel: "very-high", population: 30000000,
      latitude: 31.97, longitude: -99.90,
      sectors: [
        { name: "Energy", percentage: 42, amount: 312.9 },
        { name: "Industry", percentage: 28, amount: 208.6 },
        { name: "Transport", percentage: 18, amount: 134.1 },
        { name: "Agriculture", percentage: 7, amount: 52.2 },
        { name: "Buildings", percentage: 5, amount: 37.3 },
      ],
    },
    {
      stateCode: "CA", name: "California", countryCode: "USA",
      totalEmissions: 381, emissionsPerCapita: 9.6, rank: 2,
      intensityLevel: "medium", population: 39500000,
      latitude: 36.78, longitude: -119.42,
      sectors: [
        { name: "Transport", percentage: 39, amount: 148.6 },
        { name: "Industry", percentage: 23, amount: 87.6 },
        { name: "Energy", percentage: 17, amount: 64.8 },
        { name: "Agriculture", percentage: 11, amount: 41.9 },
        { name: "Buildings", percentage: 10, amount: 38.1 },
      ],
    },
    {
      stateCode: "PA", name: "Pennsylvania", countryCode: "USA",
      totalEmissions: 248, emissionsPerCapita: 19.4, rank: 3,
      intensityLevel: "high", population: 12800000,
      latitude: 41.20, longitude: -77.19,
      sectors: [
        { name: "Energy", percentage: 35, amount: 86.8 },
        { name: "Industry", percentage: 28, amount: 69.4 },
        { name: "Transport", percentage: 20, amount: 49.6 },
        { name: "Buildings", percentage: 10, amount: 24.8 },
        { name: "Agriculture", percentage: 7, amount: 17.4 },
      ],
    },
    {
      stateCode: "IL", name: "Illinois", countryCode: "USA",
      totalEmissions: 218, emissionsPerCapita: 17.2, rank: 4,
      intensityLevel: "high", population: 12700000,
      latitude: 40.63, longitude: -89.40,
      sectors: [
        { name: "Energy", percentage: 38, amount: 82.8 },
        { name: "Transport", percentage: 24, amount: 52.3 },
        { name: "Industry", percentage: 20, amount: 43.6 },
        { name: "Buildings", percentage: 10, amount: 21.8 },
        { name: "Agriculture", percentage: 8, amount: 17.4 },
      ],
    },
    {
      stateCode: "OH", name: "Ohio", countryCode: "USA",
      totalEmissions: 205, emissionsPerCapita: 17.6, rank: 5,
      intensityLevel: "high", population: 11700000,
      latitude: 40.38, longitude: -82.76,
      sectors: [
        { name: "Energy", percentage: 40, amount: 82.0 },
        { name: "Industry", percentage: 26, amount: 53.3 },
        { name: "Transport", percentage: 19, amount: 38.9 },
        { name: "Buildings", percentage: 9, amount: 18.5 },
        { name: "Agriculture", percentage: 6, amount: 12.3 },
      ],
    },
    {
      stateCode: "FL", name: "Florida", countryCode: "USA",
      totalEmissions: 198, emissionsPerCapita: 9.0, rank: 6,
      intensityLevel: "medium", population: 22000000,
      latitude: 27.66, longitude: -81.52,
      sectors: [
        { name: "Transport", percentage: 38, amount: 75.2 },
        { name: "Energy", percentage: 30, amount: 59.4 },
        { name: "Buildings", percentage: 14, amount: 27.7 },
        { name: "Industry", percentage: 12, amount: 23.8 },
        { name: "Agriculture", percentage: 6, amount: 11.9 },
      ],
    },
    {
      stateCode: "NY", name: "New York", countryCode: "USA",
      totalEmissions: 168, emissionsPerCapita: 8.5, rank: 7,
      intensityLevel: "medium", population: 19800000,
      latitude: 42.97, longitude: -75.91,
      sectors: [
        { name: "Transport", percentage: 32, amount: 53.8 },
        { name: "Buildings", percentage: 28, amount: 47.0 },
        { name: "Industry", percentage: 18, amount: 30.2 },
        { name: "Energy", percentage: 15, amount: 25.2 },
        { name: "Agriculture", percentage: 7, amount: 11.8 },
      ],
    },
    {
      stateCode: "WY", name: "Wyoming", countryCode: "USA",
      totalEmissions: 82, emissionsPerCapita: 143.0, rank: 8,
      intensityLevel: "very-high", population: 575000,
      latitude: 43.08, longitude: -107.29,
      sectors: [
        { name: "Energy", percentage: 55, amount: 45.1 },
        { name: "Industry", percentage: 25, amount: 20.5 },
        { name: "Transport", percentage: 12, amount: 9.8 },
        { name: "Agriculture", percentage: 5, amount: 4.1 },
        { name: "Buildings", percentage: 3, amount: 2.5 },
      ],
    },
    {
      stateCode: "WA", name: "Washington", countryCode: "USA",
      totalEmissions: 91, emissionsPerCapita: 11.6, rank: 9,
      intensityLevel: "medium", population: 7800000,
      latitude: 47.75, longitude: -120.74,
      sectors: [
        { name: "Transport", percentage: 42, amount: 38.2 },
        { name: "Industry", percentage: 25, amount: 22.8 },
        { name: "Energy", percentage: 15, amount: 13.7 },
        { name: "Agriculture", percentage: 10, amount: 9.1 },
        { name: "Buildings", percentage: 8, amount: 7.3 },
      ],
    },
    {
      stateCode: "VT", name: "Vermont", countryCode: "USA",
      totalEmissions: 6, emissionsPerCapita: 9.2, rank: 50,
      intensityLevel: "low", population: 650000,
      latitude: 44.56, longitude: -72.58,
      sectors: [
        { name: "Transport", percentage: 45, amount: 2.7 },
        { name: "Buildings", percentage: 24, amount: 1.4 },
        { name: "Agriculture", percentage: 17, amount: 1.0 },
        { name: "Industry", percentage: 8, amount: 0.5 },
        { name: "Energy", percentage: 6, amount: 0.4 },
      ],
    },
  ],
  CHN: [
    {
      stateCode: "HB", name: "Hebei", countryCode: "CHN",
      totalEmissions: 970, emissionsPerCapita: 12.6, rank: 1,
      intensityLevel: "very-high", population: 77000000,
      latitude: 38.99, longitude: 115.31,
      sectors: [
        { name: "Industry", percentage: 52, amount: 504.4 },
        { name: "Energy", percentage: 27, amount: 261.9 },
        { name: "Transport", percentage: 11, amount: 106.7 },
        { name: "Agriculture", percentage: 6, amount: 58.2 },
        { name: "Buildings", percentage: 4, amount: 38.8 },
      ],
    },
    {
      stateCode: "SD", name: "Shandong", countryCode: "CHN",
      totalEmissions: 920, emissionsPerCapita: 9.1, rank: 2,
      intensityLevel: "very-high", population: 101000000,
      latitude: 36.67, longitude: 117.00,
      sectors: [
        { name: "Energy", percentage: 45, amount: 414.0 },
        { name: "Industry", percentage: 30, amount: 276.0 },
        { name: "Transport", percentage: 12, amount: 110.4 },
        { name: "Agriculture", percentage: 8, amount: 73.6 },
        { name: "Buildings", percentage: 5, amount: 46.0 },
      ],
    },
    {
      stateCode: "JS", name: "Jiangsu", countryCode: "CHN",
      totalEmissions: 850, emissionsPerCapita: 10.0, rank: 3,
      intensityLevel: "very-high", population: 85000000,
      latitude: 32.07, longitude: 119.27,
      sectors: [
        { name: "Industry", percentage: 42, amount: 357.0 },
        { name: "Energy", percentage: 33, amount: 280.5 },
        { name: "Transport", percentage: 13, amount: 110.5 },
        { name: "Buildings", percentage: 7, amount: 59.5 },
        { name: "Agriculture", percentage: 5, amount: 42.5 },
      ],
    },
    {
      stateCode: "GD", name: "Guangdong", countryCode: "CHN",
      totalEmissions: 760, emissionsPerCapita: 5.9, rank: 4,
      intensityLevel: "high", population: 130000000,
      latitude: 23.13, longitude: 113.27,
      sectors: [
        { name: "Energy", percentage: 40, amount: 304.0 },
        { name: "Industry", percentage: 32, amount: 243.2 },
        { name: "Transport", percentage: 15, amount: 114.0 },
        { name: "Buildings", percentage: 8, amount: 60.8 },
        { name: "Agriculture", percentage: 5, amount: 38.0 },
      ],
    },
    {
      stateCode: "NM", name: "Inner Mongolia", countryCode: "CHN",
      totalEmissions: 710, emissionsPerCapita: 27.5, rank: 5,
      intensityLevel: "very-high", population: 25800000,
      latitude: 43.37, longitude: 115.18,
      sectors: [
        { name: "Energy", percentage: 58, amount: 411.8 },
        { name: "Industry", percentage: 25, amount: 177.5 },
        { name: "Agriculture", percentage: 9, amount: 63.9 },
        { name: "Transport", percentage: 5, amount: 35.5 },
        { name: "Buildings", percentage: 3, amount: 21.3 },
      ],
    },
  ],
  IND: [
    {
      stateCode: "MP", name: "Madhya Pradesh", countryCode: "IND",
      totalEmissions: 285, emissionsPerCapita: 3.5, rank: 1,
      intensityLevel: "medium", population: 81000000,
      latitude: 22.97, longitude: 78.66,
      sectors: [
        { name: "Energy", percentage: 48, amount: 136.8 },
        { name: "Agriculture", percentage: 25, amount: 71.3 },
        { name: "Industry", percentage: 14, amount: 39.9 },
        { name: "Transport", percentage: 8, amount: 22.8 },
        { name: "Buildings", percentage: 5, amount: 14.3 },
      ],
    },
    {
      stateCode: "MH", name: "Maharashtra", countryCode: "IND",
      totalEmissions: 278, emissionsPerCapita: 2.3, rank: 2,
      intensityLevel: "medium", population: 120000000,
      latitude: 19.75, longitude: 75.71,
      sectors: [
        { name: "Industry", percentage: 38, amount: 105.6 },
        { name: "Energy", percentage: 30, amount: 83.4 },
        { name: "Transport", percentage: 17, amount: 47.3 },
        { name: "Buildings", percentage: 9, amount: 25.0 },
        { name: "Agriculture", percentage: 6, amount: 16.7 },
      ],
    },
    {
      stateCode: "UP", name: "Uttar Pradesh", countryCode: "IND",
      totalEmissions: 262, emissionsPerCapita: 1.1, rank: 3,
      intensityLevel: "low", population: 240000000,
      latitude: 26.85, longitude: 80.91,
      sectors: [
        { name: "Agriculture", percentage: 40, amount: 104.8 },
        { name: "Energy", percentage: 30, amount: 78.6 },
        { name: "Industry", percentage: 15, amount: 39.3 },
        { name: "Transport", percentage: 10, amount: 26.2 },
        { name: "Buildings", percentage: 5, amount: 13.1 },
      ],
    },
  ],
  BRA: [
    {
      stateCode: "AM", name: "Amazonas", countryCode: "BRA",
      totalEmissions: 89, emissionsPerCapita: 21.6, rank: 1,
      intensityLevel: "very-high", population: 4100000,
      latitude: -3.07, longitude: -61.66,
      sectors: [
        { name: "Land Use", percentage: 60, amount: 53.4 },
        { name: "Agriculture", percentage: 22, amount: 19.6 },
        { name: "Energy", percentage: 10, amount: 8.9 },
        { name: "Transport", percentage: 5, amount: 4.5 },
        { name: "Industry", percentage: 3, amount: 2.7 },
      ],
    },
    {
      stateCode: "PA", name: "Pará", countryCode: "BRA",
      totalEmissions: 82, emissionsPerCapita: 9.5, rank: 2,
      intensityLevel: "high", population: 8600000,
      latitude: -3.41, longitude: -52.00,
      sectors: [
        { name: "Land Use", percentage: 55, amount: 45.1 },
        { name: "Agriculture", percentage: 28, amount: 23.0 },
        { name: "Energy", percentage: 9, amount: 7.4 },
        { name: "Transport", percentage: 5, amount: 4.1 },
        { name: "Industry", percentage: 3, amount: 2.5 },
      ],
    },
    {
      stateCode: "SP", name: "São Paulo", countryCode: "BRA",
      totalEmissions: 65, emissionsPerCapita: 1.4, rank: 3,
      intensityLevel: "low", population: 46000000,
      latitude: -22.19, longitude: -48.79,
      sectors: [
        { name: "Transport", percentage: 38, amount: 24.7 },
        { name: "Industry", percentage: 28, amount: 18.2 },
        { name: "Energy", percentage: 18, amount: 11.7 },
        { name: "Buildings", percentage: 10, amount: 6.5 },
        { name: "Agriculture", percentage: 6, amount: 3.9 },
      ],
    },
  ],
  DEU: [
    {
      stateCode: "NW", name: "North Rhine-Westphalia", countryCode: "DEU",
      totalEmissions: 186, emissionsPerCapita: 10.3, rank: 1,
      intensityLevel: "high", population: 18000000,
      latitude: 51.43, longitude: 7.66,
      sectors: [
        { name: "Energy", percentage: 42, amount: 78.1 },
        { name: "Industry", percentage: 28, amount: 52.1 },
        { name: "Transport", percentage: 17, amount: 31.6 },
        { name: "Buildings", percentage: 8, amount: 14.9 },
        { name: "Agriculture", percentage: 5, amount: 9.3 },
      ],
    },
    {
      stateCode: "BY", name: "Bavaria", countryCode: "DEU",
      totalEmissions: 88, emissionsPerCapita: 6.6, rank: 2,
      intensityLevel: "medium", population: 13100000,
      latitude: 48.79, longitude: 11.50,
      sectors: [
        { name: "Transport", percentage: 33, amount: 29.0 },
        { name: "Industry", percentage: 25, amount: 22.0 },
        { name: "Agriculture", percentage: 17, amount: 15.0 },
        { name: "Buildings", percentage: 13, amount: 11.4 },
        { name: "Energy", percentage: 12, amount: 10.6 },
      ],
    },
  ],
  GBR: [
    {
      stateCode: "ENG", name: "England", countryCode: "GBR",
      totalEmissions: 283, emissionsPerCapita: 5.0, rank: 1,
      intensityLevel: "medium", population: 56700000,
      latitude: 52.35, longitude: -1.17,
      sectors: [
        { name: "Transport", percentage: 28, amount: 79.2 },
        { name: "Energy", percentage: 26, amount: 73.6 },
        { name: "Industry", percentage: 20, amount: 56.6 },
        { name: "Buildings", percentage: 16, amount: 45.3 },
        { name: "Agriculture", percentage: 10, amount: 28.3 },
      ],
    },
    {
      stateCode: "SCT", name: "Scotland", countryCode: "GBR",
      totalEmissions: 38, emissionsPerCapita: 7.0, rank: 2,
      intensityLevel: "medium", population: 5500000,
      latitude: 56.49, longitude: -4.20,
      sectors: [
        { name: "Energy", percentage: 30, amount: 11.4 },
        { name: "Transport", percentage: 24, amount: 9.1 },
        { name: "Industry", percentage: 22, amount: 8.4 },
        { name: "Agriculture", percentage: 14, amount: 5.3 },
        { name: "Buildings", percentage: 10, amount: 3.8 },
      ],
    },
    {
      stateCode: "WLS", name: "Wales", countryCode: "GBR",
      totalEmissions: 28, emissionsPerCapita: 8.9, rank: 3,
      intensityLevel: "medium", population: 3150000,
      latitude: 52.13, longitude: -3.78,
      sectors: [
        { name: "Industry", percentage: 32, amount: 9.0 },
        { name: "Transport", percentage: 24, amount: 6.7 },
        { name: "Energy", percentage: 20, amount: 5.6 },
        { name: "Agriculture", percentage: 14, amount: 3.9 },
        { name: "Buildings", percentage: 10, amount: 2.8 },
      ],
    },
  ],
};

export function getStatesByCountry(countryCode: string): StateEmission[] {
  return stateEmissionsData[countryCode] || [];
}

export function getStateByCode(countryCode: string, stateCode: string): StateEmission | undefined {
  const states = stateEmissionsData[countryCode] || [];
  return states.find((s) => s.stateCode === stateCode);
}
