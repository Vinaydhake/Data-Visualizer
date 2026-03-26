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
  // ---- INDIA ----
  "IND-MH": [
    {
      cityId: "mumbai", name: "Mumbai", stateCode: "MH", countryCode: "IND",
      estimatedEmissions: 32, population: 20700000, intensityLevel: "medium",
      latitude: 19.08, longitude: 72.88,
      sectors: [
        { name: "Transport", percentage: 40, amount: 12.8 },
        { name: "Industry", percentage: 28, amount: 9.0 },
        { name: "Energy", percentage: 18, amount: 5.8 },
        { name: "Waste", percentage: 10, amount: 3.2 },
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
        { name: "Waste", percentage: 9, amount: 1.6 },
        { name: "Agriculture", percentage: 4, amount: 0.7 },
      ],
    },
    {
      cityId: "nagpur", name: "Nagpur", stateCode: "MH", countryCode: "IND",
      estimatedEmissions: 12, population: 2900000, intensityLevel: "high",
      latitude: 21.15, longitude: 79.09,
      sectors: [
        { name: "Industry", percentage: 38, amount: 4.6 },
        { name: "Transport", percentage: 28, amount: 3.4 },
        { name: "Energy", percentage: 22, amount: 2.6 },
        { name: "Waste", percentage: 8, amount: 1.0 },
        { name: "Agriculture", percentage: 4, amount: 0.5 },
      ],
    },
    {
      cityId: "nashik", name: "Nashik", stateCode: "MH", countryCode: "IND",
      estimatedEmissions: 8, population: 1900000, intensityLevel: "medium",
      latitude: 19.99, longitude: 73.79,
      sectors: [
        { name: "Industry", percentage: 35, amount: 2.8 },
        { name: "Agriculture", percentage: 30, amount: 2.4 },
        { name: "Transport", percentage: 22, amount: 1.8 },
        { name: "Energy", percentage: 8, amount: 0.6 },
        { name: "Waste", percentage: 5, amount: 0.4 },
      ],
    },
    {
      cityId: "aurangabad", name: "Aurangabad", stateCode: "MH", countryCode: "IND",
      estimatedEmissions: 7, population: 1650000, intensityLevel: "medium",
      latitude: 19.87, longitude: 75.34,
      sectors: [
        { name: "Industry", percentage: 40, amount: 2.8 },
        { name: "Transport", percentage: 25, amount: 1.8 },
        { name: "Energy", percentage: 20, amount: 1.4 },
        { name: "Waste", percentage: 10, amount: 0.7 },
        { name: "Agriculture", percentage: 5, amount: 0.4 },
      ],
    },
  ],

  "IND-GJ": [
    {
      cityId: "ahmedabad", name: "Ahmedabad", stateCode: "GJ", countryCode: "IND",
      estimatedEmissions: 38, population: 8650000, intensityLevel: "high",
      latitude: 23.02, longitude: 72.57,
      sectors: [
        { name: "Industry", percentage: 48, amount: 18.2 },
        { name: "Transport", percentage: 25, amount: 9.5 },
        { name: "Energy", percentage: 18, amount: 6.8 },
        { name: "Waste", percentage: 6, amount: 2.3 },
        { name: "Agriculture", percentage: 3, amount: 1.1 },
      ],
    },
    {
      cityId: "surat", name: "Surat", stateCode: "GJ", countryCode: "IND",
      estimatedEmissions: 42, population: 7800000, intensityLevel: "high",
      latitude: 21.17, longitude: 72.83,
      sectors: [
        { name: "Industry", percentage: 55, amount: 23.1 },
        { name: "Transport", percentage: 20, amount: 8.4 },
        { name: "Energy", percentage: 15, amount: 6.3 },
        { name: "Waste", percentage: 6, amount: 2.5 },
        { name: "Agriculture", percentage: 4, amount: 1.7 },
      ],
    },
    {
      cityId: "vadodara", name: "Vadodara", stateCode: "GJ", countryCode: "IND",
      estimatedEmissions: 28, population: 2200000, intensityLevel: "very-high",
      latitude: 22.31, longitude: 73.18,
      sectors: [
        { name: "Industry", percentage: 58, amount: 16.2 },
        { name: "Energy", percentage: 22, amount: 6.2 },
        { name: "Transport", percentage: 12, amount: 3.4 },
        { name: "Waste", percentage: 5, amount: 1.4 },
        { name: "Agriculture", percentage: 3, amount: 0.8 },
      ],
    },
    {
      cityId: "rajkot", name: "Rajkot", stateCode: "GJ", countryCode: "IND",
      estimatedEmissions: 15, population: 1800000, intensityLevel: "high",
      latitude: 22.30, longitude: 70.80,
      sectors: [
        { name: "Industry", percentage: 45, amount: 6.8 },
        { name: "Transport", percentage: 25, amount: 3.8 },
        { name: "Energy", percentage: 18, amount: 2.7 },
        { name: "Waste", percentage: 8, amount: 1.2 },
        { name: "Agriculture", percentage: 4, amount: 0.6 },
      ],
    },
  ],

  "IND-UP": [
    {
      cityId: "lucknow", name: "Lucknow", stateCode: "UP", countryCode: "IND",
      estimatedEmissions: 14, population: 3700000, intensityLevel: "medium",
      latitude: 26.85, longitude: 80.95,
      sectors: [
        { name: "Transport", percentage: 38, amount: 5.3 },
        { name: "Industry", percentage: 25, amount: 3.5 },
        { name: "Energy", percentage: 22, amount: 3.1 },
        { name: "Waste", percentage: 10, amount: 1.4 },
        { name: "Agriculture", percentage: 5, amount: 0.7 },
      ],
    },
    {
      cityId: "kanpur", name: "Kanpur", stateCode: "UP", countryCode: "IND",
      estimatedEmissions: 18, population: 3200000, intensityLevel: "high",
      latitude: 26.46, longitude: 80.33,
      sectors: [
        { name: "Industry", percentage: 48, amount: 8.6 },
        { name: "Transport", percentage: 25, amount: 4.5 },
        { name: "Energy", percentage: 18, amount: 3.2 },
        { name: "Waste", percentage: 6, amount: 1.1 },
        { name: "Agriculture", percentage: 3, amount: 0.5 },
      ],
    },
    {
      cityId: "agra", name: "Agra", stateCode: "UP", countryCode: "IND",
      estimatedEmissions: 10, population: 2000000, intensityLevel: "medium",
      latitude: 27.18, longitude: 78.01,
      sectors: [
        { name: "Transport", percentage: 35, amount: 3.5 },
        { name: "Industry", percentage: 30, amount: 3.0 },
        { name: "Energy", percentage: 22, amount: 2.2 },
        { name: "Waste", percentage: 9, amount: 0.9 },
        { name: "Agriculture", percentage: 4, amount: 0.4 },
      ],
    },
    {
      cityId: "varanasi", name: "Varanasi", stateCode: "UP", countryCode: "IND",
      estimatedEmissions: 9, population: 1500000, intensityLevel: "medium",
      latitude: 25.32, longitude: 83.00,
      sectors: [
        { name: "Transport", percentage: 40, amount: 3.6 },
        { name: "Industry", percentage: 22, amount: 2.0 },
        { name: "Energy", percentage: 20, amount: 1.8 },
        { name: "Waste", percentage: 12, amount: 1.1 },
        { name: "Agriculture", percentage: 6, amount: 0.5 },
      ],
    },
    {
      cityId: "meerut", name: "Meerut", stateCode: "UP", countryCode: "IND",
      estimatedEmissions: 8, population: 1700000, intensityLevel: "medium",
      latitude: 28.98, longitude: 77.71,
      sectors: [
        { name: "Industry", percentage: 38, amount: 3.0 },
        { name: "Transport", percentage: 32, amount: 2.6 },
        { name: "Energy", percentage: 18, amount: 1.4 },
        { name: "Waste", percentage: 8, amount: 0.6 },
        { name: "Agriculture", percentage: 4, amount: 0.3 },
      ],
    },
  ],

  "IND-TN": [
    {
      cityId: "chennai", name: "Chennai", stateCode: "TN", countryCode: "IND",
      estimatedEmissions: 30, population: 10900000, intensityLevel: "medium",
      latitude: 13.08, longitude: 80.27,
      sectors: [
        { name: "Transport", percentage: 38, amount: 11.4 },
        { name: "Industry", percentage: 28, amount: 8.4 },
        { name: "Energy", percentage: 22, amount: 6.6 },
        { name: "Waste", percentage: 8, amount: 2.4 },
        { name: "Agriculture", percentage: 4, amount: 1.2 },
      ],
    },
    {
      cityId: "coimbatore", name: "Coimbatore", stateCode: "TN", countryCode: "IND",
      estimatedEmissions: 14, population: 2500000, intensityLevel: "high",
      latitude: 11.00, longitude: 76.97,
      sectors: [
        { name: "Industry", percentage: 45, amount: 6.3 },
        { name: "Transport", percentage: 28, amount: 3.9 },
        { name: "Energy", percentage: 18, amount: 2.5 },
        { name: "Waste", percentage: 6, amount: 0.8 },
        { name: "Agriculture", percentage: 3, amount: 0.4 },
      ],
    },
    {
      cityId: "madurai", name: "Madurai", stateCode: "TN", countryCode: "IND",
      estimatedEmissions: 8, population: 1800000, intensityLevel: "medium",
      latitude: 9.92, longitude: 78.12,
      sectors: [
        { name: "Transport", percentage: 38, amount: 3.0 },
        { name: "Industry", percentage: 28, amount: 2.2 },
        { name: "Energy", percentage: 22, amount: 1.8 },
        { name: "Waste", percentage: 8, amount: 0.6 },
        { name: "Agriculture", percentage: 4, amount: 0.3 },
      ],
    },
  ],

  "IND-KA": [
    {
      cityId: "bengaluru", name: "Bengaluru", stateCode: "KA", countryCode: "IND",
      estimatedEmissions: 22, population: 13200000, intensityLevel: "medium",
      latitude: 12.97, longitude: 77.59,
      sectors: [
        { name: "Transport", percentage: 45, amount: 9.9 },
        { name: "Energy", percentage: 25, amount: 5.5 },
        { name: "Industry", percentage: 18, amount: 4.0 },
        { name: "Waste", percentage: 8, amount: 1.8 },
        { name: "Agriculture", percentage: 4, amount: 0.9 },
      ],
    },
    {
      cityId: "mysuru", name: "Mysuru", stateCode: "KA", countryCode: "IND",
      estimatedEmissions: 6, population: 1200000, intensityLevel: "low",
      latitude: 12.30, longitude: 76.65,
      sectors: [
        { name: "Transport", percentage: 40, amount: 2.4 },
        { name: "Industry", percentage: 25, amount: 1.5 },
        { name: "Energy", percentage: 22, amount: 1.3 },
        { name: "Waste", percentage: 9, amount: 0.5 },
        { name: "Agriculture", percentage: 4, amount: 0.2 },
      ],
    },
  ],

  "IND-RJ": [
    {
      cityId: "jaipur", name: "Jaipur", stateCode: "RJ", countryCode: "IND",
      estimatedEmissions: 16, population: 4000000, intensityLevel: "medium",
      latitude: 26.91, longitude: 75.79,
      sectors: [
        { name: "Transport", percentage: 38, amount: 6.1 },
        { name: "Industry", percentage: 28, amount: 4.5 },
        { name: "Energy", percentage: 22, amount: 3.5 },
        { name: "Waste", percentage: 8, amount: 1.3 },
        { name: "Agriculture", percentage: 4, amount: 0.6 },
      ],
    },
    {
      cityId: "jodhpur", name: "Jodhpur", stateCode: "RJ", countryCode: "IND",
      estimatedEmissions: 8, population: 1700000, intensityLevel: "medium",
      latitude: 26.28, longitude: 73.02,
      sectors: [
        { name: "Industry", percentage: 35, amount: 2.8 },
        { name: "Transport", percentage: 30, amount: 2.4 },
        { name: "Energy", percentage: 22, amount: 1.8 },
        { name: "Waste", percentage: 8, amount: 0.6 },
        { name: "Agriculture", percentage: 5, amount: 0.4 },
      ],
    },
  ],

  "IND-DL": [
    {
      cityId: "new-delhi", name: "New Delhi", stateCode: "DL", countryCode: "IND",
      estimatedEmissions: 38, population: 33000000, intensityLevel: "medium",
      latitude: 28.63, longitude: 77.22,
      sectors: [
        { name: "Transport", percentage: 42, amount: 16.0 },
        { name: "Industry", percentage: 24, amount: 9.1 },
        { name: "Buildings", percentage: 20, amount: 7.6 },
        { name: "Waste", percentage: 10, amount: 3.8 },
        { name: "Agriculture", percentage: 4, amount: 1.5 },
      ],
    },
  ],

  "IND-WB": [
    {
      cityId: "kolkata", name: "Kolkata", stateCode: "WB", countryCode: "IND",
      estimatedEmissions: 26, population: 14900000, intensityLevel: "medium",
      latitude: 22.57, longitude: 88.36,
      sectors: [
        { name: "Transport", percentage: 38, amount: 9.9 },
        { name: "Industry", percentage: 28, amount: 7.3 },
        { name: "Energy", percentage: 20, amount: 5.2 },
        { name: "Waste", percentage: 10, amount: 2.6 },
        { name: "Agriculture", percentage: 4, amount: 1.0 },
      ],
    },
    {
      cityId: "howrah", name: "Howrah", stateCode: "WB", countryCode: "IND",
      estimatedEmissions: 12, population: 1500000, intensityLevel: "high",
      latitude: 22.59, longitude: 88.31,
      sectors: [
        { name: "Industry", percentage: 45, amount: 5.4 },
        { name: "Transport", percentage: 25, amount: 3.0 },
        { name: "Energy", percentage: 20, amount: 2.4 },
        { name: "Waste", percentage: 7, amount: 0.8 },
        { name: "Agriculture", percentage: 3, amount: 0.4 },
      ],
    },
  ],

  "IND-TS": [
    {
      cityId: "hyderabad", name: "Hyderabad", stateCode: "TS", countryCode: "IND",
      estimatedEmissions: 24, population: 10500000, intensityLevel: "medium",
      latitude: 17.38, longitude: 78.49,
      sectors: [
        { name: "Transport", percentage: 40, amount: 9.6 },
        { name: "Industry", percentage: 28, amount: 6.7 },
        { name: "Energy", percentage: 20, amount: 4.8 },
        { name: "Waste", percentage: 8, amount: 1.9 },
        { name: "Agriculture", percentage: 4, amount: 1.0 },
      ],
    },
    {
      cityId: "warangal", name: "Warangal", stateCode: "TS", countryCode: "IND",
      estimatedEmissions: 5, population: 1000000, intensityLevel: "low",
      latitude: 17.97, longitude: 79.59,
      sectors: [
        { name: "Industry", percentage: 35, amount: 1.8 },
        { name: "Transport", percentage: 30, amount: 1.5 },
        { name: "Energy", percentage: 22, amount: 1.1 },
        { name: "Waste", percentage: 8, amount: 0.4 },
        { name: "Agriculture", percentage: 5, amount: 0.3 },
      ],
    },
  ],

  "IND-AP": [
    {
      cityId: "visakhapatnam", name: "Visakhapatnam", stateCode: "AP", countryCode: "IND",
      estimatedEmissions: 22, population: 2400000, intensityLevel: "very-high",
      latitude: 17.69, longitude: 83.22,
      sectors: [
        { name: "Industry", percentage: 55, amount: 12.1 },
        { name: "Energy", percentage: 25, amount: 5.5 },
        { name: "Transport", percentage: 12, amount: 2.6 },
        { name: "Waste", percentage: 5, amount: 1.1 },
        { name: "Agriculture", percentage: 3, amount: 0.7 },
      ],
    },
    {
      cityId: "vijayawada", name: "Vijayawada", stateCode: "AP", countryCode: "IND",
      estimatedEmissions: 9, population: 1500000, intensityLevel: "medium",
      latitude: 16.51, longitude: 80.62,
      sectors: [
        { name: "Transport", percentage: 40, amount: 3.6 },
        { name: "Industry", percentage: 28, amount: 2.5 },
        { name: "Energy", percentage: 20, amount: 1.8 },
        { name: "Waste", percentage: 8, amount: 0.7 },
        { name: "Agriculture", percentage: 4, amount: 0.4 },
      ],
    },
  ],

  "IND-CH": [
    {
      cityId: "raipur", name: "Raipur", stateCode: "CH", countryCode: "IND",
      estimatedEmissions: 28, population: 1600000, intensityLevel: "very-high",
      latitude: 21.25, longitude: 81.63,
      sectors: [
        { name: "Industry", percentage: 52, amount: 14.6 },
        { name: "Energy", percentage: 30, amount: 8.4 },
        { name: "Transport", percentage: 10, amount: 2.8 },
        { name: "Waste", percentage: 5, amount: 1.4 },
        { name: "Agriculture", percentage: 3, amount: 0.8 },
      ],
    },
    {
      cityId: "bhilai", name: "Bhilai", stateCode: "CH", countryCode: "IND",
      estimatedEmissions: 35, population: 1250000, intensityLevel: "very-high",
      latitude: 21.19, longitude: 81.38,
      sectors: [
        { name: "Industry", percentage: 65, amount: 22.8 },
        { name: "Energy", percentage: 22, amount: 7.7 },
        { name: "Transport", percentage: 8, amount: 2.8 },
        { name: "Waste", percentage: 3, amount: 1.1 },
        { name: "Agriculture", percentage: 2, amount: 0.7 },
      ],
    },
  ],

  // ---- USA ----
  "USA-TX": [
    {
      cityId: "houston", name: "Houston", stateCode: "TX", countryCode: "USA",
      estimatedEmissions: 141, population: 2300000, intensityLevel: "very-high",
      latitude: 29.76, longitude: -95.37,
      sectors: [
        { name: "Industry", percentage: 45, amount: 63.5 },
        { name: "Energy", percentage: 25, amount: 35.3 },
        { name: "Transport", percentage: 20, amount: 28.2 },
        { name: "Waste", percentage: 7, amount: 9.9 },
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
        { name: "Waste", percentage: 8, amount: 4.6 },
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
        { name: "Waste", percentage: 10, amount: 4.2 },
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
        { name: "Waste", percentage: 20, amount: 15.6 },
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
        { name: "Waste", percentage: 30, amount: 3.6 },
        { name: "Industry", percentage: 12, amount: 1.4 },
        { name: "Energy", percentage: 8, amount: 1.0 },
        { name: "Agriculture", percentage: 5, amount: 0.6 },
      ],
    },
  ],
  "USA-NY": [
    {
      cityId: "new-york-city", name: "New York City", stateCode: "NY", countryCode: "USA",
      estimatedEmissions: 53, population: 8336000, intensityLevel: "medium",
      latitude: 40.71, longitude: -74.01,
      sectors: [
        { name: "Waste", percentage: 68, amount: 36.0 },
        { name: "Transport", percentage: 22, amount: 11.7 },
        { name: "Industry", percentage: 5, amount: 2.7 },
        { name: "Energy", percentage: 3, amount: 1.6 },
        { name: "Agriculture", percentage: 2, amount: 1.1 },
      ],
    },
  ],

  // ---- CHN ----
  "CHN-HB": [
    {
      cityId: "shijiazhuang", name: "Shijiazhuang", stateCode: "HB", countryCode: "CHN",
      estimatedEmissions: 145, population: 11200000, intensityLevel: "very-high",
      latitude: 38.04, longitude: 114.52,
      sectors: [
        { name: "Industry", percentage: 55, amount: 79.8 },
        { name: "Energy", percentage: 28, amount: 40.6 },
        { name: "Transport", percentage: 10, amount: 14.5 },
        { name: "Waste", percentage: 4, amount: 5.8 },
        { name: "Agriculture", percentage: 3, amount: 4.4 },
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
        { name: "Waste", percentage: 8, amount: 6.6 },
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
        { name: "Waste", percentage: 9, amount: 5.6 },
        { name: "Agriculture", percentage: 4, amount: 2.5 },
      ],
    },
  ],

  // ---- GBR ----
  "GBR-ENG": [
    {
      cityId: "london", name: "London", stateCode: "ENG", countryCode: "GBR",
      estimatedEmissions: 42, population: 9000000, intensityLevel: "medium",
      latitude: 51.51, longitude: -0.13,
      sectors: [
        { name: "Waste", percentage: 52, amount: 21.8 },
        { name: "Transport", percentage: 26, amount: 10.9 },
        { name: "Industry", percentage: 12, amount: 5.0 },
        { name: "Energy", percentage: 7, amount: 2.9 },
        { name: "Agriculture", percentage: 3, amount: 1.3 },
      ],
    },
  ],
};

export function getCitiesByState(countryCode: string, stateCode: string): CityEmission[] {
  const key = `${countryCode}-${stateCode}`;
  return cityEmissionsData[key] || [];
}
