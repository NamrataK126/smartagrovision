import { TrendingUp, Lightbulb, Droplets, Calendar, FlaskConical } from "lucide-react";
import type { CropRecommendation } from "@/lib/cropData";
import { useLanguage } from "@/contexts/LanguageContext";

interface ResultsSectionProps {
  yieldResult: number | null;
  recommendation: CropRecommendation | null;
}

const ResultsSection = ({ yieldResult, recommendation }: ResultsSectionProps) => {
  const { t } = useLanguage();

  if (!yieldResult && !recommendation) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
      {yieldResult !== null && (
        <div className="bg-card border border-primary/30 rounded-lg p-6 glow-green">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">{t("predictedYield")}</h3>
          </div>
          <p className="text-3xl font-bold text-gradient">{yieldResult} {t("tonsPerHectare")}</p>
          <p className="text-sm text-muted-foreground mt-2">{t("basedOnConditions")}</p>
        </div>
      )}

      {recommendation && (
        <div className="bg-card border border-primary/30 rounded-lg overflow-hidden glow-green md:col-span-2">
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-foreground">{t("recommendedCrop")}</h3>
            </div>
            <p className="text-2xl font-bold text-gradient mb-1">{recommendation.emoji} {recommendation.name}</p>
            <p className="text-sm text-muted-foreground mb-4">{recommendation.reason}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-secondary/50 rounded-lg p-4 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <FlaskConical className="h-4 w-4 text-primary" />
                  <h4 className="text-sm font-semibold text-foreground">{t("fertilizerAdvice")}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{recommendation.fertilizerAdvice}</p>
              </div>
              <div className="bg-secondary/50 rounded-lg p-4 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <h4 className="text-sm font-semibold text-foreground">{t("bestTimeToGrow")}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{recommendation.bestTimeToGrow}</p>
              </div>
              <div className="bg-secondary/50 rounded-lg p-4 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Droplets className="h-4 w-4 text-primary" />
                  <h4 className="text-sm font-semibold text-foreground">{t("irrigationAdvice")}</h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{recommendation.irrigationAdvice}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsSection;
