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

function intensity(val: number, total: number): StateEmission["intensityLevel"] {
  const pct = (val / total) * 100;
  if (pct < 2) return "low";
  if (pct < 5) return "medium";
  if (pct < 9) return "high";
  return "very-high";
}

// ----- INDIA -----
// Estimates based on: India GHG Platform, MoEFCC reports, CEEW studies
// India national total 2023: ~3,371 MtCO2e
const indiaStatesRaw = [
  {
    stateCode: "GJ", name: "Gujarat",
    totalEmissions: 325, emissionsPerCapita: 4.7, rank: 1,
    population: 70400000, latitude: 22.26, longitude: 71.19,
    sectors: [
      { name: "Industry", percentage: 48, amount: 156.0 },
      { name: "Energy", percentage: 28, amount: 91.0 },
      { name: "Transport", percentage: 12, amount: 39.0 },
      { name: "Agriculture", percentage: 7, amount: 22.8 },
      { name: "Waste", percentage: 5, amount: 16.3 },
    ],
  },
  {
    stateCode: "MH", name: "Maharashtra",
    totalEmissions: 300, emissionsPerCapita: 2.5, rank: 2,
    population: 123000000, latitude: 19.75, longitude: 75.71,
    sectors: [
      { name: "Industry", percentage: 38, amount: 114.0 },
      { name: "Energy", percentage: 30, amount: 90.0 },
      { name: "Transport", percentage: 18, amount: 54.0 },
      { name: "Agriculture", percentage: 9, amount: 27.0 },
      { name: "Waste", percentage: 5, amount: 15.0 },
    ],
  },
  {
    stateCode: "UP", name: "Uttar Pradesh",
    totalEmissions: 270, emissionsPerCapita: 1.1, rank: 3,
    population: 241000000, latitude: 26.85, longitude: 80.91,
    sectors: [
      { name: "Agriculture", percentage: 42, amount: 113.4 },
      { name: "Energy", percentage: 30, amount: 81.0 },
      { name: "Industry", percentage: 14, amount: 37.8 },
      { name: "Transport", percentage: 9, amount: 24.3 },
      { name: "Waste", percentage: 5, amount: 13.5 },
    ],
  },
  {
    stateCode: "CH", name: "Chhattisgarh",
    totalEmissions: 210, emissionsPerCapita: 7.5, rank: 4,
    population: 28000000, latitude: 21.27, longitude: 81.87,
    sectors: [
      { name: "Energy", percentage: 52, amount: 109.2 },
      { name: "Industry", percentage: 28, amount: 58.8 },
      { name: "Agriculture", percentage: 10, amount: 21.0 },
      { name: "Transport", percentage: 6, amount: 12.6 },
      { name: "Waste", percentage: 4, amount: 8.4 },
    ],
  },
  {
    stateCode: "WB", name: "West Bengal",
    totalEmissions: 195, emissionsPerCapita: 2.1, rank: 5,
    population: 93000000, latitude: 22.98, longitude: 87.85,
    sectors: [
      { name: "Energy", percentage: 45, amount: 87.8 },
      { name: "Industry", percentage: 22, amount: 42.9 },
      { name: "Agriculture", percentage: 20, amount: 39.0 },
      { name: "Transport", percentage: 8, amount: 15.6 },
      { name: "Waste", percentage: 5, amount: 9.8 },
    ],
  },
  {
    stateCode: "TN", name: "Tamil Nadu",
    totalEmissions: 190, emissionsPerCapita: 2.5, rank: 6,
    population: 77000000, latitude: 11.13, longitude: 78.66,
    sectors: [
      { name: "Industry", percentage: 35, amount: 66.5 },
      { name: "Energy", percentage: 32, amount: 60.8 },
      { name: "Transport", percentage: 18, amount: 34.2 },
      { name: "Agriculture", percentage: 10, amount: 19.0 },
      { name: "Waste", percentage: 5, amount: 9.5 },
    ],
  },
  {
    stateCode: "AP", name: "Andhra Pradesh",
    totalEmissions: 175, emissionsPerCapita: 3.4, rank: 7,
    population: 52000000, latitude: 15.91, longitude: 79.74,
    sectors: [
      { name: "Energy", percentage: 42, amount: 73.5 },
      { name: "Agriculture", percentage: 25, amount: 43.8 },
      { name: "Industry", percentage: 18, amount: 31.5 },
      { name: "Transport", percentage: 10, amount: 17.5 },
      { name: "Waste", percentage: 5, amount: 8.8 },
    ],
  },
  {
    stateCode: "MP", name: "Madhya Pradesh",
    totalEmissions: 165, emissionsPerCapita: 2.0, rank: 8,
    population: 84000000, latitude: 22.97, longitude: 78.66,
    sectors: [
      { name: "Energy", percentage: 45, amount: 74.3 },
      { name: "Agriculture", percentage: 28, amount: 46.2 },
      { name: "Industry", percentage: 14, amount: 23.1 },
      { name: "Transport", percentage: 8, amount: 13.2 },
      { name: "Waste", percentage: 5, amount: 8.3 },
    ],
  },
  {
    stateCode: "RJ", name: "Rajasthan",
    totalEmissions: 160, emissionsPerCapita: 2.1, rank: 9,
    population: 79000000, latitude: 27.02, longitude: 74.22,
    sectors: [
      { name: "Energy", percentage: 40, amount: 64.0 },
      { name: "Agriculture", percentage: 28, amount: 44.8 },
      { name: "Industry", percentage: 18, amount: 28.8 },
      { name: "Transport", percentage: 9, amount: 14.4 },
      { name: "Waste", percentage: 5, amount: 8.0 },
    ],
  },
  {
    stateCode: "KA", name: "Karnataka",
    totalEmissions: 145, emissionsPerCapita: 2.2, rank: 10,
    population: 66000000, latitude: 15.32, longitude: 75.71,
    sectors: [
      { name: "Industry", percentage: 32, amount: 46.4 },
      { name: "Energy", percentage: 30, amount: 43.5 },
      { name: "Agriculture", percentage: 22, amount: 31.9 },
      { name: "Transport", percentage: 11, amount: 15.9 },
      { name: "Waste", percentage: 5, amount: 7.3 },
    ],
  },
  {
    stateCode: "TS", name: "Telangana",
    totalEmissions: 135, emissionsPerCapita: 3.6, rank: 11,
    population: 37000000, latitude: 18.11, longitude: 79.02,
    sectors: [
      { name: "Energy", percentage: 50, amount: 67.5 },
      { name: "Industry", percentage: 22, amount: 29.7 },
      { name: "Agriculture", percentage: 18, amount: 24.3 },
      { name: "Transport", percentage: 6, amount: 8.1 },
      { name: "Waste", percentage: 4, amount: 5.4 },
    ],
  },
  {
    stateCode: "HR", name: "Haryana",
    totalEmissions: 125, emissionsPerCapita: 4.2, rank: 12,
    population: 29000000, latitude: 29.06, longitude: 76.08,
    sectors: [
      { name: "Agriculture", percentage: 35, amount: 43.8 },
      { name: "Industry", percentage: 28, amount: 35.0 },
      { name: "Energy", percentage: 22, amount: 27.5 },
      { name: "Transport", percentage: 10, amount: 12.5 },
      { name: "Waste", percentage: 5, amount: 6.3 },
    ],
  },
  {
    stateCode: "OR", name: "Odisha",
    totalEmissions: 120, emissionsPerCapita: 2.6, rank: 13,
    population: 46000000, latitude: 20.94, longitude: 85.10,
    sectors: [
      { name: "Industry", percentage: 40, amount: 48.0 },
      { name: "Energy", percentage: 38, amount: 45.6 },
      { name: "Agriculture", percentage: 12, amount: 14.4 },
      { name: "Transport", percentage: 6, amount: 7.2 },
      { name: "Waste", percentage: 4, amount: 4.8 },
    ],
  },
  {
    stateCode: "JH", name: "Jharkhand",
    totalEmissions: 105, emissionsPerCapita: 3.0, rank: 14,
    population: 35000000, latitude: 23.61, longitude: 85.28,
    sectors: [
      { name: "Industry", percentage: 42, amount: 44.1 },
      { name: "Energy", percentage: 36, amount: 37.8 },
      { name: "Agriculture", percentage: 12, amount: 12.6 },
      { name: "Transport", percentage: 6, amount: 6.3 },
      { name: "Waste", percentage: 4, amount: 4.2 },
    ],
  },
  {
    stateCode: "PB", name: "Punjab",
    totalEmissions: 100, emissionsPerCapita: 3.3, rank: 15,
    population: 30000000, latitude: 31.15, longitude: 75.34,
    sectors: [
      { name: "Agriculture", percentage: 45, amount: 45.0 },
      { name: "Industry", percentage: 22, amount: 22.0 },
      { name: "Energy", percentage: 18, amount: 18.0 },
      { name: "Transport", percentage: 10, amount: 10.0 },
      { name: "Waste", percentage: 5, amount: 5.0 },
    ],
  },
  {
    stateCode: "BR", name: "Bihar",
    totalEmissions: 80, emissionsPerCapita: 0.7, rank: 16,
    population: 124000000, latitude: 25.09, longitude: 85.31,
    sectors: [
      { name: "Agriculture", percentage: 55, amount: 44.0 },
      { name: "Energy", percentage: 22, amount: 17.6 },
      { name: "Transport", percentage: 13, amount: 10.4 },
      { name: "Industry", percentage: 6, amount: 4.8 },
      { name: "Waste", percentage: 4, amount: 3.2 },
    ],
  },
  {
    stateCode: "KL", name: "Kerala",
    totalEmissions: 65, emissionsPerCapita: 1.8, rank: 17,
    population: 35000000, latitude: 10.85, longitude: 76.27,
    sectors: [
      { name: "Transport", percentage: 38, amount: 24.7 },
      { name: "Industry", percentage: 22, amount: 14.3 },
      { name: "Energy", percentage: 20, amount: 13.0 },
      { name: "Agriculture", percentage: 12, amount: 7.8 },
      { name: "Waste", percentage: 8, amount: 5.2 },
    ],
  },
  {
    stateCode: "DL", name: "Delhi",
    totalEmissions: 60, emissionsPerCapita: 1.7, rank: 18,
    population: 33000000, latitude: 28.70, longitude: 77.10,
    sectors: [
      { name: "Transport", percentage: 42, amount: 25.2 },
      { name: "Industry", percentage: 25, amount: 15.0 },
      { name: "Buildings", percentage: 20, amount: 12.0 },
      { name: "Energy", percentage: 9, amount: 5.4 },
      { name: "Waste", percentage: 4, amount: 2.4 },
    ],
  },
  {
    stateCode: "AS", name: "Assam",
    totalEmissions: 45, emissionsPerCapita: 1.3, rank: 19,
    population: 35000000, latitude: 26.24, longitude: 92.54,
    sectors: [
      { name: "Agriculture", percentage: 48, amount: 21.6 },
      { name: "Energy", percentage: 28, amount: 12.6 },
      { name: "Transport", percentage: 12, amount: 5.4 },
      { name: "Industry", percentage: 8, amount: 3.6 },
      { name: "Waste", percentage: 4, amount: 1.8 },
    ],
  },
  {
    stateCode: "UK", name: "Uttarakhand",
    totalEmissions: 40, emissionsPerCapita: 3.7, rank: 20,
    population: 11000000, latitude: 30.07, longitude: 79.09,
    sectors: [
      { name: "Industry", percentage: 38, amount: 15.2 },
      { name: "Transport", percentage: 25, amount: 10.0 },
      { name: "Energy", percentage: 22, amount: 8.8 },
      { name: "Agriculture", percentage: 10, amount: 4.0 },
      { name: "Waste", percentage: 5, amount: 2.0 },
    ],
  },
  {
    stateCode: "HP", name: "Himachal Pradesh",
    totalEmissions: 25, emissionsPerCapita: 3.5, rank: 21,
    population: 7000000, latitude: 31.10, longitude: 77.17,
    sectors: [
      { name: "Industry", percentage: 35, amount: 8.8 },
      { name: "Transport", percentage: 28, amount: 7.0 },
      { name: "Energy", percentage: 22, amount: 5.5 },
      { name: "Agriculture", percentage: 10, amount: 2.5 },
      { name: "Waste", percentage: 5, amount: 1.3 },
    ],
  },
  {
    stateCode: "JK", name: "Jammu & Kashmir",
    totalEmissions: 28, emissionsPerCapita: 2.3, rank: 22,
    population: 13600000, latitude: 33.73, longitude: 76.92,
    sectors: [
      { name: "Agriculture", percentage: 32, amount: 9.0 },
      { name: "Transport", percentage: 28, amount: 7.8 },
      { name: "Energy", percentage: 22, amount: 6.2 },
      { name: "Industry", percentage: 12, amount: 3.4 },
      { name: "Waste", percentage: 6, amount: 1.7 },
    ],
  },
  {
    stateCode: "GA", name: "Goa",
    totalEmissions: 12, emissionsPerCapita: 7.7, rank: 23,
    population: 1500000, latitude: 15.30, longitude: 74.12,
    sectors: [
      { name: "Industry", percentage: 38, amount: 4.6 },
      { name: "Transport", percentage: 30, amount: 3.6 },
      { name: "Energy", percentage: 20, amount: 2.4 },
      { name: "Buildings", percentage: 7, amount: 0.8 },
      { name: "Waste", percentage: 5, amount: 0.6 },
    ],
  },
  {
    stateCode: "TR", name: "Tripura",
    totalEmissions: 15, emissionsPerCapita: 3.8, rank: 24,
    population: 3700000, latitude: 23.94, longitude: 91.99,
    sectors: [
      { name: "Agriculture", percentage: 42, amount: 6.3 },
      { name: "Energy", percentage: 30, amount: 4.5 },
      { name: "Transport", percentage: 15, amount: 2.3 },
      { name: "Industry", percentage: 8, amount: 1.2 },
      { name: "Waste", percentage: 5, amount: 0.8 },
    ],
  },
  {
    stateCode: "MN", name: "Manipur",
    totalEmissions: 10, emissionsPerCapita: 3.3, rank: 25,
    population: 3000000, latitude: 24.66, longitude: 93.91,
    sectors: [
      { name: "Agriculture", percentage: 45, amount: 4.5 },
      { name: "Transport", percentage: 25, amount: 2.5 },
      { name: "Energy", percentage: 18, amount: 1.8 },
      { name: "Industry", percentage: 7, amount: 0.7 },
      { name: "Waste", percentage: 5, amount: 0.5 },
    ],
  },
  {
    stateCode: "ML", name: "Meghalaya",
    totalEmissions: 14, emissionsPerCapita: 4.7, rank: 26,
    population: 3100000, latitude: 25.47, longitude: 91.37,
    sectors: [
      { name: "Agriculture", percentage: 40, amount: 5.6 },
      { name: "Industry", percentage: 28, amount: 3.9 },
      { name: "Energy", percentage: 18, amount: 2.5 },
      { name: "Transport", percentage: 10, amount: 1.4 },
      { name: "Waste", percentage: 4, amount: 0.6 },
    ],
  },
  {
    stateCode: "NL", name: "Nagaland",
    totalEmissions: 8, emissionsPerCapita: 3.5, rank: 27,
    population: 2200000, latitude: 26.17, longitude: 94.56,
    sectors: [
      { name: "Agriculture", percentage: 50, amount: 4.0 },
      { name: "Transport", percentage: 22, amount: 1.8 },
      { name: "Energy", percentage: 18, amount: 1.4 },
      { name: "Industry", percentage: 6, amount: 0.5 },
      { name: "Waste", percentage: 4, amount: 0.3 },
    ],
  },
  {
    stateCode: "AR", name: "Arunachal Pradesh",
    totalEmissions: 10, emissionsPerCapita: 6.5, rank: 28,
    population: 1500000, latitude: 28.22, longitude: 94.73,
    sectors: [
      { name: "Agriculture", percentage: 48, amount: 4.8 },
      { name: "Transport", percentage: 25, amount: 2.5 },
      { name: "Energy", percentage: 15, amount: 1.5 },
      { name: "Industry", percentage: 7, amount: 0.7 },
      { name: "Waste", percentage: 5, amount: 0.5 },
    ],
  },
  {
    stateCode: "MZ", name: "Mizoram",
    totalEmissions: 5, emissionsPerCapita: 4.2, rank: 29,
    population: 1200000, latitude: 23.16, longitude: 92.94,
    sectors: [
      { name: "Agriculture", percentage: 45, amount: 2.3 },
      { name: "Transport", percentage: 28, amount: 1.4 },
      { name: "Energy", percentage: 17, amount: 0.9 },
      { name: "Industry", percentage: 5, amount: 0.3 },
      { name: "Waste", percentage: 5, amount: 0.3 },
    ],
  },
  {
    stateCode: "SK", name: "Sikkim",
    totalEmissions: 3, emissionsPerCapita: 4.6, rank: 30,
    population: 650000, latitude: 27.53, longitude: 88.51,
    sectors: [
      { name: "Agriculture", percentage: 40, amount: 1.2 },
      { name: "Industry", percentage: 28, amount: 0.8 },
      { name: "Transport", percentage: 20, amount: 0.6 },
      { name: "Energy", percentage: 8, amount: 0.2 },
      { name: "Waste", percentage: 4, amount: 0.1 },
    ],
  },
];

const indiaTotal = 3371;
const indiaStates: StateEmission[] = indiaStatesRaw.map((s, i) => ({
  ...s,
  countryCode: "IND",
  intensityLevel: intensity(s.totalEmissions, indiaTotal),
}));

const stateEmissionsData: Record<string, StateEmission[]> = {
  IND: indiaStates,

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
        { name: "Waste", percentage: 5, amount: 37.3 },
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
        { name: "Waste", percentage: 10, amount: 38.1 },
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
        { name: "Waste", percentage: 10, amount: 24.8 },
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
        { name: "Waste", percentage: 10, amount: 21.8 },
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
        { name: "Waste", percentage: 9, amount: 18.5 },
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
        { name: "Waste", percentage: 14, amount: 27.7 },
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
        { name: "Waste", percentage: 28, amount: 47.0 },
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
        { name: "Waste", percentage: 3, amount: 2.5 },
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
        { name: "Waste", percentage: 8, amount: 7.3 },
      ],
    },
    {
      stateCode: "VT", name: "Vermont", countryCode: "USA",
      totalEmissions: 6, emissionsPerCapita: 9.2, rank: 50,
      intensityLevel: "low", population: 650000,
      latitude: 44.56, longitude: -72.58,
      sectors: [
        { name: "Transport", percentage: 45, amount: 2.7 },
        { name: "Waste", percentage: 24, amount: 1.4 },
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
        { name: "Waste", percentage: 4, amount: 38.8 },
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
        { name: "Waste", percentage: 5, amount: 46.0 },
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
        { name: "Waste", percentage: 7, amount: 59.5 },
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
        { name: "Waste", percentage: 8, amount: 60.8 },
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
        { name: "Waste", percentage: 3, amount: 21.3 },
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
        { name: "Waste", percentage: 3, amount: 2.7 },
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
        { name: "Waste", percentage: 3, amount: 2.5 },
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
        { name: "Waste", percentage: 10, amount: 6.5 },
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
        { name: "Waste", percentage: 8, amount: 14.9 },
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
        { name: "Waste", percentage: 13, amount: 11.4 },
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
        { name: "Waste", percentage: 16, amount: 45.3 },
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
        { name: "Waste", percentage: 10, amount: 3.8 },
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
        { name: "Waste", percentage: 10, amount: 2.8 },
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
