import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { CropComparison as CropComparisonType } from "@/lib/cropData";
import { Trophy, Droplets, Mountain, Sun } from "lucide-react";

interface CropComparisonProps {
  data: CropComparisonType[];
}

const CropComparisonView = ({ data }: CropComparisonProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 animate-scale-in">
      <h2 className="text-lg font-semibold text-foreground mb-1 flex items-center gap-2">
        <Trophy className="h-5 w-5 text-primary" />
        Crop Comparison
      </h2>
      <p className="text-sm text-muted-foreground mb-5">Ranked by suitability for your conditions</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((crop, i) => (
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
                🏆 Best Choice
              </Badge>
            )}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{crop.emoji}</span>
              <div>
                <h3 className="font-semibold text-foreground">{crop.name}</h3>
                <span className="text-xs text-muted-foreground">Rank #{i + 1}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Suitability</span>
                  <span className={crop.suitability >= 70 ? "text-primary" : "text-warning"}>{crop.suitability}%</span>
                </div>
                <Progress value={crop.suitability} className="h-2" />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Mountain className="h-3 w-3" /> Yield
                </div>
                <span className="text-foreground text-right">{crop.expectedYield} t/ha</span>

                <div className="flex items-center gap-1 text-muted-foreground">
                  <Droplets className="h-3 w-3" /> Water
                </div>
                <span className="text-foreground text-right">{crop.waterRequirement}</span>

                <div className="flex items-center gap-1 text-muted-foreground">
                  <Mountain className="h-3 w-3" /> Soil
                </div>
                <span className="text-foreground text-right">{crop.soilCompatibility}%</span>

                <div className="flex items-center gap-1 text-muted-foreground">
                  <Sun className="h-3 w-3" /> Climate
                </div>
                <span className="text-foreground text-right">{crop.climateMatch}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CropComparisonView;
