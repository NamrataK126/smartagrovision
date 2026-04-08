export interface CropPreset {
  name: string;
  emoji: string;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  rainfall: number;
  temperature: number;
  humidity: number;
  expectedYield: number;
  waterRequirement: string;
  soilCompatibility: number;
  climateMatch: number;
}

export const cropPresets: Record<string, CropPreset> = {
  maize: {
    name: "Maize", emoji: "🌽", ph: 6.0, nitrogen: 80, phosphorus: 40, potassium: 20,
    rainfall: 600, temperature: 25, humidity: 65, expectedYield: 4.5,
    waterRequirement: "500-800mm", soilCompatibility: 85, climateMatch: 80,
  },
  rice: {
    name: "Rice", emoji: "🌾", ph: 6.5, nitrogen: 80, phosphorus: 40, potassium: 40,
    rainfall: 1200, temperature: 27, humidity: 80, expectedYield: 5.2,
    waterRequirement: "1000-1500mm", soilCompatibility: 78, climateMatch: 85,
  },
  wheat: {
    name: "Wheat", emoji: "🌾", ph: 6.5, nitrogen: 100, phosphorus: 50, potassium: 30,
    rainfall: 400, temperature: 20, humidity: 55, expectedYield: 3.8,
    waterRequirement: "300-500mm", soilCompatibility: 82, climateMatch: 75,
  },
  ragi: {
    name: "Ragi", emoji: "🌱", ph: 5.5, nitrogen: 40, phosphorus: 20, potassium: 20,
    rainfall: 800, temperature: 28, humidity: 70, expectedYield: 2.5,
    waterRequirement: "600-900mm", soilCompatibility: 90, climateMatch: 88,
  },
  sugarcane: {
    name: "Sugarcane", emoji: "🍃", ph: 6.5, nitrogen: 120, phosphorus: 60, potassium: 80,
    rainfall: 1500, temperature: 30, humidity: 75, expectedYield: 70,
    waterRequirement: "1200-1800mm", soilCompatibility: 75, climateMatch: 82,
  },
  pulses: {
    name: "Pulses", emoji: "🌿", ph: 6.8, nitrogen: 20, phosphorus: 40, potassium: 20,
    rainfall: 500, temperature: 24, humidity: 60, expectedYield: 1.8,
    waterRequirement: "400-600mm", soilCompatibility: 88, climateMatch: 78,
  },
};

export const cropList = Object.keys(cropPresets);

export interface FarmFormData {
  cropType: string;
  sowingDate: string;
  farmArea: number;
  soilPh: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  rainfall: number;
  temperature: number;
  humidity: number;
}

export interface CropComparison {
  name: string;
  emoji: string;
  suitability: number;
  expectedYield: number;
  waterRequirement: string;
  soilCompatibility: number;
  climateMatch: number;
  isBest: boolean;
}

export function predictYield(data: FarmFormData): number {
  const preset = cropPresets[data.cropType];
  if (!preset) return 3.5;
  const phFactor = 1 - Math.abs(data.soilPh - preset.ph) * 0.1;
  const nFactor = Math.min(data.nitrogen / preset.nitrogen, 1.2);
  const rainFactor = 1 - Math.abs(data.rainfall - preset.rainfall) / preset.rainfall * 0.3;
  const tempFactor = 1 - Math.abs(data.temperature - preset.temperature) / 20;
  const score = phFactor * nFactor * rainFactor * tempFactor;
  return Math.round(preset.expectedYield * Math.max(0.3, Math.min(1.3, score)) * 10) / 10;
}

export interface CropRecommendation {
  name: string;
  emoji: string;
  reason: string;
  fertilizerAdvice: string;
  bestTimeToGrow: string;
  irrigationAdvice: string;
}

const recommendationData: Record<string, Omit<CropRecommendation, 'reason'>> = {
  wheat: {
    name: "Wheat", emoji: "🌾",
    fertilizerAdvice: "Apply 120 kg/ha Nitrogen in split doses. Use 60 kg/ha Phosphorus at sowing. Add Potassium based on soil test.",
    bestTimeToGrow: "October to December (Rabi season). Harvest in March–April.",
    irrigationAdvice: "Irrigate at crown root initiation, tillering, jointing, flowering, and grain filling stages. Total 4–6 irrigations needed.",
  },
  rice: {
    name: "Rice", emoji: "🌾",
    fertilizerAdvice: "Apply 80–100 kg/ha Nitrogen in 3 splits. Use 40 kg/ha Phosphorus as basal dose. Apply 40 kg/ha Potassium.",
    bestTimeToGrow: "June to July (Kharif season). Harvest in October–November.",
    irrigationAdvice: "Maintain 5 cm standing water during vegetative stage. Drain field 15 days before harvest. Requires 1200–1500 mm water.",
  },
  barley: {
    name: "Barley", emoji: "🌿",
    fertilizerAdvice: "Apply 60–80 kg/ha Nitrogen and 40 kg/ha Phosphorus. Barley is less demanding on fertilizers than wheat.",
    bestTimeToGrow: "October to November (Rabi season). Harvest in March–April.",
    irrigationAdvice: "Requires 2–3 irrigations. Critical stages: crown root initiation and heading. Tolerates mild drought.",
  },
  pulses: {
    name: "Pulses", emoji: "🌿",
    fertilizerAdvice: "Apply 20 kg/ha Nitrogen as starter dose. Use 40–60 kg/ha Phosphorus. Pulses fix their own nitrogen via root nodules.",
    bestTimeToGrow: "June–July (Kharif) or October–November (Rabi) depending on variety.",
    irrigationAdvice: "Light irrigation at flowering and pod formation. Avoid waterlogging. Total 2–3 irrigations sufficient.",
  },
};

export function recommendCrop(data: FarmFormData): CropRecommendation {
  let cropKey: string;
  if (data.soilPh >= 6 && data.soilPh <= 7.5) {
    cropKey = "wheat";
  } else if (data.soilPh >= 5 && data.soilPh < 6) {
    cropKey = "rice";
  } else if (data.soilPh > 7.5) {
    cropKey = "barley";
  } else {
    cropKey = "pulses";
  }
  const rec = recommendationData[cropKey];
  return {
    ...rec,
    reason: `${rec.name} is the best crop to cultivate based on your soil pH of ${data.soilPh}`,
  };
}

export function compareCrops(data: FarmFormData): CropComparison[] {
  const results: CropComparison[] = [];
  for (const [, preset] of Object.entries(cropPresets)) {
    const phScore = (1 - Math.abs(data.soilPh - preset.ph) / 7) * 100;
    const rainScore = (1 - Math.abs(data.rainfall - preset.rainfall) / 2000) * 100;
    const tempScore = (1 - Math.abs(data.temperature - preset.temperature) / 30) * 100;
    const humScore = (1 - Math.abs(data.humidity - preset.humidity) / 100) * 100;
    const suitability = Math.round((phScore + rainScore + tempScore + humScore) / 4);
    results.push({
      name: preset.name, emoji: preset.emoji, suitability,
      expectedYield: preset.expectedYield, waterRequirement: preset.waterRequirement,
      soilCompatibility: preset.soilCompatibility, climateMatch: preset.climateMatch,
      isBest: false,
    });
  }
  const maxSuit = Math.max(...results.map(r => r.suitability));
  results.forEach(r => { if (r.suitability === maxSuit) r.isBest = true; });
  results.sort((a, b) => b.suitability - a.suitability);
  return results;
}
