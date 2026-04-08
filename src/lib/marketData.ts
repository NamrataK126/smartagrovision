export interface MarketPrice {
  crop: string;
  emoji: string;
  pricePerKg: number;
  unit: string;
}

export const marketPrices: MarketPrice[] = [
  { crop: "rice", emoji: "🌾", pricePerKg: 22, unit: "₹/kg" },
  { crop: "wheat", emoji: "🌾", pricePerKg: 25, unit: "₹/kg" },
  { crop: "maize", emoji: "🌽", pricePerKg: 18, unit: "₹/kg" },
  { crop: "ragi", emoji: "🌱", pricePerKg: 32, unit: "₹/kg" },
  { crop: "sugarcane", emoji: "🍃", pricePerKg: 3.5, unit: "₹/kg" },
  { crop: "pulses", emoji: "🌿", pricePerKg: 65, unit: "₹/kg" },
];

export interface ProfitEstimate {
  crop: string;
  emoji: string;
  pricePerKg: number;
  yieldTons: number;
  totalProfit: number;
  isBest: boolean;
}

export function calculateProfits(
  yieldPerCrop: Record<string, number>,
  farmArea: number
): ProfitEstimate[] {
  const results: ProfitEstimate[] = marketPrices.map((mp) => {
    const yieldTons = (yieldPerCrop[mp.crop] || 0) * farmArea;
    const totalProfit = yieldTons * 1000 * mp.pricePerKg;
    return {
      crop: mp.crop,
      emoji: mp.emoji,
      pricePerKg: mp.pricePerKg,
      yieldTons: Math.round(yieldTons * 10) / 10,
      totalProfit: Math.round(totalProfit),
      isBest: false,
    };
  });

  const maxProfit = Math.max(...results.map((r) => r.totalProfit));
  results.forEach((r) => {
    if (r.totalProfit === maxProfit && maxProfit > 0) r.isBest = true;
  });
  results.sort((a, b) => b.totalProfit - a.totalProfit);
  return results;
}
