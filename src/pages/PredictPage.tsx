import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import type { FarmFormData } from "@/lib/cropData";
import { predictYield, cropPresets } from "@/lib/cropData";
import { marketPrices } from "@/lib/marketData";

const PredictPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const formData = location.state?.formData as FarmFormData | undefined;

  if (!formData) {
    navigate("/");
    return null;
  }

  const yieldResult = predictYield(formData);
  const preset = cropPresets[formData.cropType];
  const price = marketPrices.find((m) => m.crop === formData.cropType);
  const totalProfit = price ? Math.round(yieldResult * formData.farmArea * 1000 * price.pricePerKg) : 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-6 text-muted-foreground hover:text-foreground gap-2">
          <ArrowLeft className="h-4 w-4" /> {t("back")}
        </Button>

        <div className="bg-card border border-primary/30 rounded-lg p-8 glow-green animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">{t("predictedYield")}</h1>
          </div>

          <div className="text-center py-6">
            <p className="text-5xl font-extrabold text-gradient mb-2">{yieldResult} {t("tonsPerHectare")}</p>
            <p className="text-muted-foreground">{t("basedOnConditions")}</p>
            {preset && (
              <p className="text-lg mt-2 text-foreground">{preset.emoji} {t(formData.cropType)}</p>
            )}
          </div>

          {price && (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-secondary/50 rounded-lg p-4 border border-border text-center">
                <p className="text-xs text-muted-foreground mb-1">{t("pricePerKg")}</p>
                <p className="text-xl font-bold text-foreground">₹{price.pricePerKg}</p>
              </div>
              <div className="bg-secondary/50 rounded-lg p-4 border border-border text-center">
                <p className="text-xs text-muted-foreground mb-1">{t("yield")}</p>
                <p className="text-xl font-bold text-foreground">{Math.round(yieldResult * formData.farmArea * 10) / 10} tons</p>
              </div>
              <div className="bg-primary/10 rounded-lg p-4 border border-primary/30 text-center">
                <p className="text-xs text-muted-foreground mb-1">{t("estimatedProfit")}</p>
                <p className="text-xl font-bold text-gradient">₹{totalProfit.toLocaleString()}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictPage;
