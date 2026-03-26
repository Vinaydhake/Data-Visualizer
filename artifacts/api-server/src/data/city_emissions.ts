export interface CityEmission {
  cityId: string;
  name: string;
  stateCode: string;
  countryCode: string;
  estimatedEmissions: number;
  population: number;
  intensityLevel: "low" | "medium" | "high" | "very-high";
  sectors: { name: string; percentage: number; amount: number }[];
  latitude: number;
  longitude: number;
}

const cityEmissionsData: Record<string, CityEmission[]> = {
  "USA-TX": [
    {
      cityId: "houston", name: "Houston", stateCode: "TX", countryCode: "USA",
      estimatedEmissions: 141, population: 2300000, intensityLevel: "very-high",
      latitude: 29.76, longitude: -95.37,
      sectors: [
        { name: "Industry", percentage: 45, amount: 63.5 },
        { name: "Energy", percentage: 25, amount: 35.3 },
        { name: "Transport", percentage: 20, amount: 28.2 },
        { name: "Buildings", percentage: 7, amount: 9.9 },
        { name: "Agriculture", percentage: 3, amount: 4.2 },
      ],
    },
    {
      cityId: "dallas", name: "Dallas", stateCode: "TX", countryCode: "USA",
      estimatedEmissions: 58, population: 1340000, intensityLevel: "high",
      latitude: 32.78, longitude: -96.80,
      sectors: [
        { name: "Transport", percentage: 38, amount: 22.0 },
        { name: "Energy", percentage: 30, amount: 17.4 },
        { name: "Industry", percentage: 20, amount: 11.6 },
        { name: "Buildings", percentage: 8, amount: 4.6 },
        { name: "Agriculture", percentage: 4, amount: 2.3 },
      ],
    },
    {
      cityId: "san-antonio", name: "San Antonio", stateCode: "TX", countryCode: "USA",
      estimatedEmissions: 42, population: 1434000, intensityLevel: "medium",
      latitude: 29.42, longitude: -98.49,
      sectors: [
        { name: "Transport", percentage: 42, amount: 17.6 },
        { name: "Energy", percentage: 28, amount: 11.8 },
        { name: "Industry", percentage: 15, amount: 6.3 },
        { name: "Buildings", percentage: 10, amount: 4.2 },
        { name: "Agriculture", percentage: 5, amount: 2.1 },
      ],
    },
  ],
  "USA-CA": [
    {
      cityId: "los-angeles", name: "Los Angeles", stateCode: "CA", countryCode: "USA",
      estimatedEmissions: 78, population: 3980000, intensityLevel: "high",
      latitude: 34.05, longitude: -118.24,
      sectors: [
        { name: "Transport", percentage: 52, amount: 40.6 },
        { name: "Buildings", percentage: 20, amount: 15.6 },
        { name: "Industry", percentage: 15, amount: 11.7 },
        { name: "Energy", percentage: 10, amount: 7.8 },
        { name: "Agriculture", percentage: 3, amount: 2.3 },
      ],
    },
    {
      cityId: "san-francisco", name: "San Francisco", stateCode: "CA", countryCode: "USA",
      estimatedEmissions: 12, population: 875000, intensityLevel: "low",
      latitude: 37.77, longitude: -122.42,
      sectors: [
        { name: "Transport", percentage: 45, amount: 5.4 },
        { name: "Buildings", percentage: 30, amount: 3.6 },
        { name: "Industry", percentage: 12, amount: 1.4 },
        { name: "Energy", percentage: 8, amount: 1.0 },
        { name: "Agriculture", percentage: 5, amount: 0.6 },
      ],
    },
    {
      cityId: "san-diego", name: "San Diego", stateCode: "CA", countryCode: "USA",
      estimatedEmissions: 22, population: 1390000, intensityLevel: "low",
      latitude: 32.72, longitude: -117.16,
      sectors: [
        { name: "Transport", percentage: 48, amount: 10.6 },
        { name: "Buildings", percentage: 22, amount: 4.8 },
        { name: "Industry", percentage: 15, amount: 3.3 },
        { name: "Energy", percentage: 10, amount: 2.2 },
        { name: "Agriculture", percentage: 5, amount: 1.1 },
      ],
    },
  ],
  "USA-NY": [
    {
      cityId: "new-york-city", name: "New York City", stateCode: "NY", countryCode: "USA",
      estimatedEmissions: 53, population: 8336000, intensityLevel: "medium",
      latitude: 40.71, longitude: -74.01,
      sectors: [
        { name: "Buildings", percentage: 68, amount: 36.0 },
        { name: "Transport", percentage: 22, amount: 11.7 },
        { name: "Industry", percentage: 5, amount: 2.7 },
        { name: "Energy", percentage: 3, amount: 1.6 },
        { name: "Agriculture", percentage: 2, amount: 1.1 },
      ],
    },
    {
      cityId: "buffalo", name: "Buffalo", stateCode: "NY", countryCode: "USA",
      estimatedEmissions: 8, population: 280000, intensityLevel: "medium",
      latitude: 42.89, longitude: -78.87,
      sectors: [
        { name: "Industry", percentage: 35, amount: 2.8 },
        { name: "Energy", percentage: 28, amount: 2.2 },
        { name: "Transport", percentage: 20, amount: 1.6 },
        { name: "Buildings", percentage: 12, amount: 1.0 },
        { name: "Agriculture", percentage: 5, amount: 0.4 },
      ],
    },
  ],
  "CHN-HB": [
    {
      cityId: "shijiazhuang", name: "Shijiazhuang", stateCode: "HB", countryCode: "CHN",
      estimatedEmissions: 145, population: 11200000, intensityLevel: "very-high",
      latitude: 38.04, longitude: 114.52,
      sectors: [
        { name: "Industry", percentage: 55, amount: 79.8 },
        { name: "Energy", percentage: 28, amount: 40.6 },
        { name: "Transport", percentage: 10, amount: 14.5 },
        { name: "Buildings", percentage: 4, amount: 5.8 },
        { name: "Agriculture", percentage: 3, amount: 4.4 },
      ],
    },
    {
      cityId: "tangshan", name: "Tangshan", stateCode: "HB", countryCode: "CHN",
      estimatedEmissions: 220, population: 7600000, intensityLevel: "very-high",
      latitude: 39.63, longitude: 118.18,
      sectors: [
        { name: "Industry", percentage: 62, amount: 136.4 },
        { name: "Energy", percentage: 25, amount: 55.0 },
        { name: "Transport", percentage: 8, amount: 17.6 },
        { name: "Buildings", percentage: 3, amount: 6.6 },
        { name: "Agriculture", percentage: 2, amount: 4.4 },
      ],
    },
  ],
  "CHN-GD": [
    {
      cityId: "guangzhou", name: "Guangzhou", stateCode: "GD", countryCode: "CHN",
      estimatedEmissions: 82, population: 18700000, intensityLevel: "high",
      latitude: 23.13, longitude: 113.26,
      sectors: [
        { name: "Industry", percentage: 38, amount: 31.2 },
        { name: "Energy", percentage: 30, amount: 24.6 },
        { name: "Transport", percentage: 20, amount: 16.4 },
        { name: "Buildings", percentage: 8, amount: 6.6 },
        { name: "Agriculture", percentage: 4, amount: 3.3 },
      ],
    },
    {
      cityId: "shenzhen", name: "Shenzhen", stateCode: "GD", countryCode: "CHN",
      estimatedEmissions: 62, population: 17500000, intensityLevel: "medium",
      latitude: 22.54, longitude: 114.06,
      sectors: [
        { name: "Transport", percentage: 35, amount: 21.7 },
        { name: "Industry", percentage: 30, amount: 18.6 },
        { name: "Energy", percentage: 22, amount: 13.6 },
        { name: "Buildings", percentage: 9, amount: 5.6 },
        { name: "Agriculture", percentage: 4, amount: 2.5 },
      ],
    },
  ],
  "GBR-ENG": [
    {
      cityId: "london", name: "London", stateCode: "ENG", countryCode: "GBR",
      estimatedEmissions: 42, population: 9000000, intensityLevel: "medium",
      latitude: 51.51, longitude: -0.13,
      sectors: [
        { name: "Buildings", percentage: 52, amount: 21.8 },
        { name: "Transport", percentage: 26, amount: 10.9 },
        { name: "Industry", percentage: 12, amount: 5.0 },
        { name: "Energy", percentage: 7, amount: 2.9 },
        { name: "Agriculture", percentage: 3, amount: 1.3 },
      ],
    },
    {
      cityId: "manchester", name: "Manchester", stateCode: "ENG", countryCode: "GBR",
      estimatedEmissions: 11, population: 2800000, intensityLevel: "medium",
      latitude: 53.48, longitude: -2.24,
      sectors: [
        { name: "Transport", percentage: 30, amount: 3.3 },
        { name: "Buildings", percentage: 35, amount: 3.9 },
        { name: "Industry", percentage: 22, amount: 2.4 },
        { name: "Energy", percentage: 9, amount: 1.0 },
        { name: "Agriculture", percentage: 4, amount: 0.4 },
      ],
    },
  ],
  "DEU-NW": [
    {
      cityId: "cologne", name: "Cologne", stateCode: "NW", countryCode: "DEU",
      estimatedEmissions: 14, population: 1080000, intensityLevel: "medium",
      latitude: 50.94, longitude: 6.96,
      sectors: [
        { name: "Transport", percentage: 32, amount: 4.5 },
        { name: "Buildings", percentage: 28, amount: 3.9 },
        { name: "Industry", percentage: 22, amount: 3.1 },
        { name: "Energy", percentage: 12, amount: 1.7 },
        { name: "Agriculture", percentage: 6, amount: 0.8 },
      ],
    },
    {
      cityId: "dusseldorf", name: "Düsseldorf", stateCode: "NW", countryCode: "DEU",
      estimatedEmissions: 12, population: 645000, intensityLevel: "high",
      latitude: 51.23, longitude: 6.79,
      sectors: [
        { name: "Industry", percentage: 35, amount: 4.2 },
        { name: "Energy", percentage: 28, amount: 3.4 },
        { name: "Transport", percentage: 22, amount: 2.6 },
        { name: "Buildings", percentage: 10, amount: 1.2 },
        { name: "Agriculture", percentage: 5, amount: 0.6 },
      ],
    },
  ],
  "IND-MH": [
    {
      cityId: "mumbai", name: "Mumbai", stateCode: "MH", countryCode: "IND",
      estimatedEmissions: 32, population: 20700000, intensityLevel: "medium",
      latitude: 19.08, longitude: 72.88,
      sectors: [
        { name: "Transport", percentage: 40, amount: 12.8 },
        { name: "Industry", percentage: 28, amount: 9.0 },
        { name: "Energy", percentage: 18, amount: 5.8 },
        { name: "Buildings", percentage: 10, amount: 3.2 },
        { name: "Agriculture", percentage: 4, amount: 1.3 },
      ],
    },
    {
      cityId: "pune", name: "Pune", stateCode: "MH", countryCode: "IND",
      estimatedEmissions: 18, population: 7400000, intensityLevel: "medium",
      latitude: 18.52, longitude: 73.86,
      sectors: [
        { name: "Transport", percentage: 35, amount: 6.3 },
        { name: "Industry", percentage: 32, amount: 5.8 },
        { name: "Energy", percentage: 20, amount: 3.6 },
        { name: "Buildings", percentage: 9, amount: 1.6 },
        { name: "Agriculture", percentage: 4, amount: 0.7 },
      ],
    },
  ],
};

export function getCitiesByState(countryCode: string, stateCode: string): CityEmission[] {
  const key = `${countryCode}-${stateCode}`;
  return cityEmissionsData[key] || [];
}
