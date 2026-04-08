import { TrendingUp, Lightbulb } from "lucide-react";
import muskmelonImg from "@/assets/muskmelon.jpg";

interface ResultsSectionProps {
  yieldResult: number | null;
  recommendation: { name: string; emoji: string; reason: string } | null;
}

const ResultsSection = ({ yieldResult, recommendation }: ResultsSectionProps) => {
  if (!yieldResult && !recommendation) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
      {yieldResult !== null && (
        <div className="bg-card border border-primary/30 rounded-lg p-6 glow-green">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">Predicted Yield</h3>
          </div>
          <p className="text-3xl font-bold text-gradient">{yieldResult} tons/hectare</p>
          <p className="text-sm text-muted-foreground mt-2">Based on your farm conditions</p>
        </div>
      )}

      {recommendation && (
        <div className="bg-card border border-primary/30 rounded-lg overflow-hidden glow-green">
          <img src={muskmelonImg} alt="Recommended crop" className="w-full h-40 object-cover" loading="lazy" />
          <div className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-foreground">Recommended Crop</h3>
            </div>
            <p className="text-foreground font-medium">{recommendation.emoji} {recommendation.name}</p>
            <p className="text-sm text-muted-foreground mt-1">{recommendation.reason}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsSection;
