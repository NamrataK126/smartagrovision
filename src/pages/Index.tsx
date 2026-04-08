import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Loader2, TrendingUp, Lightbulb, BarChart3 } from "lucide-react";
import Header from "@/components/Header";
import QuickStart from "@/components/QuickStart";
import FarmForm from "@/components/FarmForm";
import ResultsSection from "@/components/ResultsSection";
import { recommendCrop } from "@/lib/cropData";
import type { FarmFormData, CropRecommendation } from "@/lib/cropData";
import { useLanguage } from "@/contexts/LanguageContext";

const defaultForm: FarmFormData = {
  cropType: "", sowingDate: "", farmArea: 1, soilPh: 6.5,
  nitrogen: 60, phosphorus: 40, potassium: 30,
  rainfall: 600, temperature: 25, humidity: 65,
};

const Index = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FarmFormData>(defaultForm);
  const [selectedQuickCrop, setSelectedQuickCrop] = useState("");
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<CropRecommendation | null>(null);

  const handleQuickCrop = useCallback((crop: string) => {
    setSelectedQuickCrop(crop);
    setFormData(prev => ({ ...prev, cropType: crop }));
    setRecommendation(null);
  }, []);

  const handleFormChange = useCallback((partial: Partial<FarmFormData>) => {
    setFormData(prev => ({ ...prev, ...partial }));
  }, []);

  const handlePredict = () => {
    setLoading(true);
    setRecommendation(null);
    setTimeout(() => {
      setLoading(false);
      navigate("/predict", { state: { formData } });
    }, 600);
  };

  const handleRecommend = () => {
    setLoading(true);
    setRecommendation(null);
    setTimeout(() => {
      setRecommendation(recommendCrop(formData));
      setLoading(false);
    }, 600);
  };

  const handleCompare = () => {
    setLoading(true);
    setRecommendation(null);
    setTimeout(() => {
      setLoading(false);
      navigate("/compare", { state: { formData } });
    }, 600);
  };

  const handleVoiceResult = useCallback((text: string) => {
    const lower = text.toLowerCase();
    const crops = ["maize", "rice", "wheat", "ragi", "sugarcane", "pulses"];
    const found = crops.find((c) => lower.includes(c));
    if (found) {
      setSelectedQuickCrop(found);
      setFormData((prev) => ({ ...prev, cropType: found }));
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <Header onVoiceResult={handleVoiceResult} />

        <div className="space-y-6">
          <QuickStart selectedCrop={selectedQuickCrop} onSelectCrop={handleQuickCrop} />
          <FarmForm formData={formData} onChange={handleFormChange} />

          <div className="flex flex-wrap gap-3 justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <Button onClick={handlePredict} disabled={loading} className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <TrendingUp className="h-4 w-4" />}
              {t("predictYield")}
            </Button>
            <Button onClick={handleRecommend} disabled={loading} variant="outline" className="border-primary text-primary hover:bg-primary/10 gap-2">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lightbulb className="h-4 w-4" />}
              {t("getRecommendation")}
            </Button>
            <Button onClick={handleCompare} disabled={loading} variant="outline" className="border-primary text-primary hover:bg-primary/10 gap-2">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <BarChart3 className="h-4 w-4" />}
              {t("compareCrops")}
            </Button>
          </div>

          {loading && (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          <ResultsSection yieldResult={null} recommendation={recommendation} />
        </div>
      </div>
    </div>
  );
};

export default Index;
