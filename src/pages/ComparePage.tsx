import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Trophy, Droplets, Mountain, Sun, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/contexts/LanguageContext";
import type { FarmFormData } from "@/lib/cropData";
import { compareCrops, predictYield, cropPresets } from "@/lib/cropData";
import { calculateProfits } from "@/lib/marketData";

const ComparePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const formData = location.state?.formData as FarmFormData | undefined;

  if (!formData) {
    navigate("/");
    return null;
  }

  const comparison = compareCrops(formData);

  // Calculate yields for all crops to compute profits
  const yieldPerCrop: Record<string, number> = {};
  for (const key of Object.keys(cropPresets)) {
    yieldPerCrop[key] = predictYield({ ...formData, cropType: key });
  }
  const profits = calculateProfits(yieldPerCrop, formData.farmArea);
  const bestProfit = profits.find((p) => p.isBest);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-6 text-muted-foreground hover:text-foreground gap-2">
          <ArrowLeft className="h-4 w-4" /> {t("back")}
        </Button>

        {/* Crop Comparison */}
        <div className="bg-card border border-border rounded-lg p-6 animate-fade-in mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-1 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            {t("cropComparison")}
          </h2>
          <p className="text-sm text-muted-foreground mb-5">{t("rankedBy")}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {comparison.map((crop, i) => (
              <div
                key={crop.name}
                className={`relative rounded-lg border p-5 transition-all duration-300 ${
                  crop.isBest
                    ? "border-primary bg-primary/5 glow-green"
                    : "border-border bg-secondary hover:border-primary/30"
                }`}
              >
                {crop.isBest && (
                  <Badge className="absolute -top-2 right-3 bg-primary text-primary-foreground text-xs">
                    {t("bestChoice")}
                  </Badge>
                )}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl">{crop.emoji}</span>
                  <div>
                    <h3 className="font-semibold text-foreground">{crop.name}</h3>
                    <span className="text-xs text-muted-foreground">{t("rank")} #{i + 1}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">{t("suitability")}</span>
                      <span className={crop.suitability >= 70 ? "text-primary" : "text-warning"}>{crop.suitability}%</span>
                    </div>
                    <Progress value={crop.suitability} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Mountain className="h-3 w-3" /> {t("yield")}
                    </div>
                    <span className="text-foreground text-right">{crop.expectedYield} t/ha</span>

                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Droplets className="h-3 w-3" /> {t("water")}
                    </div>
                    <span className="text-foreground text-right">{crop.waterRequirement}</span>

                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Mountain className="h-3 w-3" /> {t("soil")}
                    </div>
                    <span className="text-foreground text-right">{crop.soilCompatibility}%</span>

                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Sun className="h-3 w-3" /> {t("climate")}
                    </div>
                    <span className="text-foreground text-right">{crop.climateMatch}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Price & Profit */}
        <div className="bg-card border border-border rounded-lg p-6 animate-fade-in">
          <h2 className="text-lg font-semibold text-foreground mb-1 flex items-center gap-2">
            <IndianRupee className="h-5 w-5 text-primary" />
            {t("marketPrices")}
          </h2>
          {bestProfit && (
            <p className="text-sm text-primary mb-5">
              {t("bestProfitMsg")}: {bestProfit.emoji} {t(bestProfit.crop)} — ₹{bestProfit.totalProfit.toLocaleString()}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {profits.map((p) => (
              <div
                key={p.crop}
                className={`relative rounded-lg border p-4 ${
                  p.isBest
                    ? "border-primary bg-primary/5 glow-green"
                    : "border-border bg-secondary"
                }`}
              >
                {p.isBest && (
                  <Badge className="absolute -top-2 right-3 bg-primary text-primary-foreground text-xs">
                    {t("mostProfitable")}
                  </Badge>
                )}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">{p.emoji}</span>
                  <h3 className="font-semibold text-foreground">{t(p.crop)}</h3>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("pricePerKg")}</span>
                    <span className="text-foreground">₹{p.pricePerKg}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t("yield")}</span>
                    <span className="text-foreground">{p.yieldTons} tons</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span className="text-muted-foreground">{t("totalProfit")}</span>
                    <span className="text-gradient">₹{p.totalProfit.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparePage;
