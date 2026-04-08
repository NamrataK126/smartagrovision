import { cropPresets } from "@/lib/cropData";
import { useLanguage } from "@/contexts/LanguageContext";

interface QuickStartProps {
  selectedCrop: string;
  onSelectCrop: (crop: string) => void;
}

const QuickStart = ({ selectedCrop, onSelectCrop }: QuickStartProps) => {
  const { t } = useLanguage();

  return (
    <div className="bg-card border border-border rounded-lg p-6 animate-fade-in">
      <h2 className="text-lg font-semibold text-foreground mb-1">{t("quickStart")}</h2>
      <p className="text-sm text-muted-foreground mb-4">{t("quickStartDesc")}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {Object.entries(cropPresets).map(([key, crop]) => (
          <button
            key={key}
            onClick={() => onSelectCrop(key)}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
              selectedCrop === key
                ? "bg-primary/15 border-primary text-primary glow-green"
                : "bg-secondary border-border text-secondary-foreground hover:border-primary/50 hover:bg-primary/5"
            }`}
          >
            <span className="text-lg">{crop.emoji}</span>
            {t(key)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickStart;
