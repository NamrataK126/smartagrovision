import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, TrendingUp, Lightbulb, BarChart3 } from "lucide-react";
import Header from "@/components/Header";
import QuickStart from "@/components/QuickStart";
import FarmForm from "@/components/FarmForm";
import ResultsSection from "@/components/ResultsSection";
import CropComparisonView from "@/components/CropComparison";
import { cropPresets, predictYield, recommendCrop, compareCrops } from "@/lib/cropData";
import type { FarmFormData, CropComparison } from "@/lib/cropData";

const defaultForm: FarmFormData = {
  cropType: "", sowingDate: "", farmArea: 1, soilPh: 6.5,
  nitrogen: 60, phosphorus: 40, potassium: 30,
  rainfall: 600, temperature: 25, humidity: 65,
};

const Index = () => {
  const [formData, setFormData] = useState<FarmFormData>(defaultForm);
  const [selectedQuickCrop, setSelectedQuickCrop] = useState("");
  const [loading, setLoading] = useState(false);
  const [yieldResult, setYieldResult] = useState<number | null>(null);
  const [recommendation, setRecommendation] = useState<{ name: string; emoji: string; reason: string } | null>(null);
  const [comparison, setComparison] = useState<CropComparison[] | null>(null);

  const handleQuickCrop = useCallback((crop: string) => {
    setSelectedQuickCrop(crop);
    const preset = cropPresets[crop];
    setFormData({
      ...formData,
      cropType: crop,
      soilPh: preset.ph, nitrogen: preset.nitrogen, phosphorus: preset.phosphorus,
      potassium: preset.potassium, rainfall: preset.rainfall,
      temperature: preset.temperature, humidity: preset.humidity,
    });
    setYieldResult(null);
    setRecommendation(null);
    setComparison(null);
  }, [formData]);

  const handleFormChange = useCallback((partial: Partial<FarmFormData>) => {
    setFormData(prev => ({ ...prev, ...partial }));
  }, []);

  const simulate = (fn: () => void) => {
    setLoading(true);
    setYieldResult(null);
    setRecommendation(null);
    setComparison(null);
    setTimeout(() => { fn(); setLoading(false); }, 800);
  };

  const handlePredict = () => simulate(() => setYieldResult(predictYield(formData)));
  const handleRecommend = () => simulate(() => setRecommendation(recommendCrop(formData)));
  const handleCompare = () => simulate(() => setComparison(compareCrops(formData)));

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <Header />

        <div className="space-y-6">
          <QuickStart selectedCrop={selectedQuickCrop} onSelectCrop={handleQuickCrop} />
          <FarmForm formData={formData} onChange={handleFormChange} />

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <Button onClick={handlePredict} disabled={loading} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <TrendingUp className="h-4 w-4" />}
              Predict Yield
            </Button>
            <Button onClick={handleRecommend} disabled={loading} variant="outline" className="border-primary text-primary hover:bg-primary/10 gap-2">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lightbulb className="h-4 w-4" />}
              Get Recommendation
            </Button>
            <Button onClick={handleCompare} disabled={loading} variant="outline" className="border-primary text-primary hover:bg-primary/10 gap-2">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <BarChart3 className="h-4 w-4" />}
              Compare Crops
            </Button>
          </div>

          {loading && (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          <ResultsSection yieldResult={yieldResult} recommendation={recommendation} />
          {comparison && <CropComparisonView data={comparison} />}
        </div>
      </div>
    </div>
  );
};

export default Index;
