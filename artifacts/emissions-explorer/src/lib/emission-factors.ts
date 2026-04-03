// Emission factors (kg CO2e per unit)
export const EMISSION_FACTORS = {
  electricity: {
    global_avg: 0.475, // kg CO2e per kWh (global average grid)
    india: 0.82,
    usa: 0.386,
    eu: 0.276,
    china: 0.555,
  },
  transport: {
    car_per_km: 0.192, // kg CO2e per km (avg petrol car)
    ev_per_km: 0.053,
    bike_per_km: 0.0,
    bus_per_km: 0.089,
    metro_per_km: 0.041,
    flight_per_km: 0.255, // economy class
    moto_per_km: 0.103,
  },
  food: {
    vegan_daily: 1.5, // kg CO2e per day
    vegetarian_daily: 2.0,
    low_meat_daily: 3.3,
    medium_meat_daily: 5.6,
    high_meat_daily: 7.2,
  },
  waste: {
    // Annual kg CO2e based on habits
    no_recycling: 700,
    some_recycling: 450,
    heavy_recycling: 200,
    composting_bonus: -80,
    high_plastic: 120,
    low_plastic: 30,
  },
  ac: {
    per_hour_kwh: 1.5, // kWh consumed per AC hour
  },
};

// National averages in tCO2e per year
export const NATIONAL_AVERAGES = {
  global: 4.7,
  india: 1.9,
  usa: 14.5,
  china: 7.4,
  eu: 6.8,
  uk: 5.1,
  australia: 14.8,
  brazil: 2.2,
};

export interface EmissionsInput {
  familyMembers: number;
  country: string;

  // Electricity
  monthlyKwh: number;
  acHoursPerDay: number;

  // Transport
  carKmPerWeek: number;
  bikeKmPerWeek: number;
  publicTransportKmPerWeek: number;
  flightsPerYear: number;
  avgFlightDistanceKm: number;

  // Food
  dietType: "vegan" | "vegetarian" | "low-meat" | "medium-meat" | "high-meat";

  // Waste
  recyclingHabit: "none" | "some" | "heavy";
  composting: boolean;
  plasticUsage: "low" | "medium" | "high";
}

export interface EmissionsBreakdown {
  electricity: number;
  transport: number;
  food: number;
  waste: number;
  total: number;
  perCapita: number;
}

export function calculateEmissions(input: EmissionsInput): EmissionsBreakdown {
  const factor =
    EMISSION_FACTORS.electricity[input.country as keyof typeof EMISSION_FACTORS.electricity] ??
    EMISSION_FACTORS.electricity.global_avg;

  // Electricity (annual tonnes CO2e)
  const acKwhMonthly = input.acHoursPerDay * 30 * EMISSION_FACTORS.ac.per_hour_kwh;
  const totalKwhMonthly = input.monthlyKwh + acKwhMonthly;
  const electricity = (totalKwhMonthly * 12 * factor) / 1000;

  // Transport (annual tonnes CO2e)
  const carAnnual =
    input.carKmPerWeek * 52 * EMISSION_FACTORS.transport.car_per_km;
  const bikeAnnual = 0;
  const transitAnnual =
    input.publicTransportKmPerWeek * 52 * EMISSION_FACTORS.transport.bus_per_km;
  const flightAnnual =
    input.flightsPerYear * input.avgFlightDistanceKm * EMISSION_FACTORS.transport.flight_per_km;
  const transport = (carAnnual + bikeAnnual + transitAnnual + flightAnnual) / 1000;

  // Food (annual tonnes CO2e per household)
  // dietType uses hyphens ("medium-meat") but factor keys use underscores ("medium_meat_daily")
  const dietKey = `${input.dietType.replace(/-/g, "_")}_daily` as keyof typeof EMISSION_FACTORS.food;
  const foodDailyFactor = (EMISSION_FACTORS.food[dietKey] as number) ?? EMISSION_FACTORS.food.medium_meat_daily;
  const food = (foodDailyFactor * 365 * input.familyMembers) / 1000;

  // Waste (annual tonnes CO2e for household)
  const recycleBase = EMISSION_FACTORS.waste[`${input.recyclingHabit}_recycling` as keyof typeof EMISSION_FACTORS.waste] as number;
  const compostBonus = input.composting ? EMISSION_FACTORS.waste.composting_bonus : 0;
  const plasticFactor =
    input.plasticUsage === "high"
      ? EMISSION_FACTORS.waste.high_plastic
      : input.plasticUsage === "medium"
      ? (EMISSION_FACTORS.waste.high_plastic + EMISSION_FACTORS.waste.low_plastic) / 2
      : EMISSION_FACTORS.waste.low_plastic;
  const waste = ((recycleBase + compostBonus + plasticFactor) * input.familyMembers) / 1000;

  const total = electricity + transport + food + waste;
  const members = Math.max(1, input.familyMembers);
  const perCapita = total / members;

  return { electricity, transport, food, waste, total, perCapita };
}

export interface Recommendation {
  id: string;
  category: "transport" | "electricity" | "food" | "waste";
  title: string;
  description: string;
  annualSavingKg: number;
  difficulty: "easy" | "medium" | "hard";
  icon: string;
}

export function generateRecommendations(
  input: EmissionsInput,
  breakdown: EmissionsBreakdown
): Recommendation[] {
  const recs: Recommendation[] = [];
  const { transport, electricity, food, waste } = breakdown;
  const total = breakdown.total;

  // ---- TRANSPORT ----
  if (input.carKmPerWeek > 50) {
    recs.push({
      id: "carpool",
      category: "transport",
      title: "Carpool 2 days per week",
      description: `You drive ${input.carKmPerWeek} km/week. Sharing rides 2 days cuts car emissions by 40% on those days.`,
      annualSavingKg: input.carKmPerWeek * 52 * 0.4 * EMISSION_FACTORS.transport.car_per_km,
      difficulty: "easy",
      icon: "🚗",
    });
  }
  if (input.carKmPerWeek > 20 && input.publicTransportKmPerWeek < 20) {
    const saving = Math.min(input.carKmPerWeek * 0.3, 50) * 52 *
      (EMISSION_FACTORS.transport.car_per_km - EMISSION_FACTORS.transport.bus_per_km);
    recs.push({
      id: "public-transit",
      category: "transport",
      title: "Switch 30% of car trips to public transit",
      description: "Buses and trains emit 50-70% less CO₂ per km than a solo car journey.",
      annualSavingKg: saving,
      difficulty: "easy",
      icon: "🚌",
    });
  }
  if (input.carKmPerWeek > 10) {
    recs.push({
      id: "cycling",
      category: "transport",
      title: "Cycle or walk for short trips (< 5 km)",
      description: "Replace short car trips with zero-emission cycling or walking, saving fuel and improving health.",
      annualSavingKg: Math.min(input.carKmPerWeek * 0.2, 30) * 52 * EMISSION_FACTORS.transport.car_per_km,
      difficulty: "easy",
      icon: "🚴",
    });
  }
  if (input.flightsPerYear > 1) {
    recs.push({
      id: "flight-reduction",
      category: "transport",
      title: `Reduce flights by 1 per year`,
      description: `Each flight contributes significantly. Replacing one flight with train travel can save hundreds of kg CO₂e.`,
      annualSavingKg: input.avgFlightDistanceKm * EMISSION_FACTORS.transport.flight_per_km * 0.9,
      difficulty: "medium",
      icon: "✈️",
    });
  }
  if (input.carKmPerWeek > 100) {
    recs.push({
      id: "ev",
      category: "transport",
      title: "Switch to an Electric Vehicle (EV)",
      description: "EVs emit 70-80% less CO₂ per km compared to petrol cars, especially on cleaner grids.",
      annualSavingKg:
        input.carKmPerWeek * 52 * (EMISSION_FACTORS.transport.car_per_km - EMISSION_FACTORS.transport.ev_per_km),
      difficulty: "hard",
      icon: "⚡",
    });
  }

  // ---- ELECTRICITY ----
  if (input.acHoursPerDay > 4) {
    const acKwh = input.acHoursPerDay * 365 * EMISSION_FACTORS.ac.per_hour_kwh;
    const factor =
      EMISSION_FACTORS.electricity[input.country as keyof typeof EMISSION_FACTORS.electricity] ??
      EMISSION_FACTORS.electricity.global_avg;
    recs.push({
      id: "ac-reduction",
      category: "electricity",
      title: "Reduce AC usage by 2 hours/day",
      description: `Your AC runs ${input.acHoursPerDay} hrs/day. Reducing by 2 hrs with fans or natural ventilation saves significant energy.`,
      annualSavingKg: 2 * 365 * EMISSION_FACTORS.ac.per_hour_kwh * factor,
      difficulty: "easy",
      icon: "❄️",
    });
  }
  if (input.monthlyKwh > 200) {
    const factor =
      EMISSION_FACTORS.electricity[input.country as keyof typeof EMISSION_FACTORS.electricity] ??
      EMISSION_FACTORS.electricity.global_avg;
    recs.push({
      id: "led-appliances",
      category: "electricity",
      title: "Switch to LED lighting and energy-efficient appliances",
      description: "LED lights use 75% less energy than incandescent. Energy Star appliances can reduce household electricity by 10-15%.",
      annualSavingKg: input.monthlyKwh * 0.12 * 12 * factor,
      difficulty: "easy",
      icon: "💡",
    });
  }
  if (input.monthlyKwh > 300) {
    const factor =
      EMISSION_FACTORS.electricity[input.country as keyof typeof EMISSION_FACTORS.electricity] ??
      EMISSION_FACTORS.electricity.global_avg;
    recs.push({
      id: "solar",
      category: "electricity",
      title: "Install rooftop solar panels",
      description: "Rooftop solar can offset 50-80% of household electricity consumption with zero operational emissions.",
      annualSavingKg: input.monthlyKwh * 0.6 * 12 * factor,
      difficulty: "hard",
      icon: "☀️",
    });
  }

  // ---- FOOD ----
  if (input.dietType === "high-meat" || input.dietType === "medium-meat") {
    const currentFactor = EMISSION_FACTORS.food[`${input.dietType}_daily`];
    const targetFactor = EMISSION_FACTORS.food.vegetarian_daily;
    recs.push({
      id: "meatless-days",
      category: "food",
      title: "Try 2-3 meat-free days per week",
      description: "Reducing red meat consumption by 2-3 days/week is one of the highest-impact dietary changes you can make.",
      annualSavingKg: ((currentFactor as number) - targetFactor) * 365 * 0.35 * input.familyMembers,
      difficulty: "easy",
      icon: "🥗",
    });
    recs.push({
      id: "local-food",
      category: "food",
      title: "Buy locally produced seasonal food",
      description: "Local and seasonal produce reduces transport and cold-chain emissions by 20-30% compared to imported food.",
      annualSavingKg: (currentFactor as number) * 365 * 0.08 * input.familyMembers,
      difficulty: "easy",
      icon: "🌱",
    });
  }
  if (input.dietType === "high-meat") {
    recs.push({
      id: "plant-based-protein",
      category: "food",
      title: "Substitute beef with legumes or plant protein once a week",
      description: "Beef produces 20x more CO₂e than lentils per gram of protein. Even small substitutions add up.",
      annualSavingKg: 52 * 3.5 * input.familyMembers, // ~3.5 kg saved per beef-free meal per person
      difficulty: "easy",
      icon: "🫘",
    });
  }

  // ---- WASTE ----
  if (input.recyclingHabit === "none" || input.recyclingHabit === "some") {
    const saving = input.recyclingHabit === "none" ? 500 : 250;
    recs.push({
      id: "recycling",
      category: "waste",
      title: "Implement full household recycling",
      description: "Sorting paper, plastic, glass, and metal for recycling can cut landfill waste emissions by 60-70%.",
      annualSavingKg: saving * input.familyMembers,
      difficulty: "easy",
      icon: "♻️",
    });
  }
  if (!input.composting) {
    recs.push({
      id: "composting",
      category: "waste",
      title: "Start composting food and garden waste",
      description: "Composting diverts organic waste from landfill, preventing methane (a potent GHG) from being released.",
      annualSavingKg: 80 * input.familyMembers,
      difficulty: "easy",
      icon: "🌿",
    });
  }
  if (input.plasticUsage === "high" || input.plasticUsage === "medium") {
    recs.push({
      id: "reduce-plastic",
      category: "waste",
      title: "Switch to reusable bags, bottles, and containers",
      description: "Reducing single-use plastic usage cuts plastic production emissions and landfill waste by 50%.",
      annualSavingKg: input.plasticUsage === "high" ? 90 * input.familyMembers : 45 * input.familyMembers,
      difficulty: "easy",
      icon: "🛍️",
    });
  }

  // Sort by saving potential, take top 8
  return recs.sort((a, b) => b.annualSavingKg - a.annualSavingKg).slice(0, 8);
}
