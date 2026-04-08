import { Calendar, Droplets, Thermometer, CloudRain, Leaf, FlaskConical } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cropPresets } from "@/lib/cropData";
import type { FarmFormData } from "@/lib/cropData";

interface FarmFormProps {
  formData: FarmFormData;
  onChange: (data: Partial<FarmFormData>) => void;
}

const InfoTip = ({ text }: { text: string }) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <span className="ml-1 text-muted-foreground cursor-help text-xs">ℹ️</span>
    </TooltipTrigger>
    <TooltipContent className="max-w-[200px]"><p>{text}</p></TooltipContent>
  </Tooltip>
);

const FarmForm = ({ formData, onChange }: FarmFormProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
      <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
        <Leaf className="h-5 w-5 text-primary" />
        Farm Details
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Crop Type */}
        <div className="space-y-2">
          <Label className="text-sm text-foreground">Crop Type</Label>
          <Select value={formData.cropType} onValueChange={(v) => onChange({ cropType: v })}>
            <SelectTrigger className="bg-secondary border-border">
              <SelectValue placeholder="Select Crop Type" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(cropPresets).map(([key, c]) => (
                <SelectItem key={key} value={key}>{c.emoji} {c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sowing Date */}
        <div className="space-y-2">
          <Label className="text-sm text-foreground flex items-center">
            <Calendar className="h-4 w-4 mr-1 text-primary" /> Sowing Date
          </Label>
          <Input type="date" value={formData.sowingDate} onChange={(e) => onChange({ sowingDate: e.target.value })}
            className="bg-secondary border-border" />
        </div>

        {/* Farm Area */}
        <div className="space-y-2">
          <Label className="text-sm text-foreground">Farm Area (hectares) <InfoTip text="Total cultivable area" /></Label>
          <Input type="number" placeholder="e.g., 2.5" value={formData.farmArea || ""} onChange={(e) => onChange({ farmArea: +e.target.value })}
            className="bg-secondary border-border" />
        </div>

        {/* Soil pH */}
        <div className="space-y-2">
          <Label className="text-sm text-foreground flex items-center">
            <FlaskConical className="h-4 w-4 mr-1 text-primary" /> Soil pH <InfoTip text="Ideal range 5.5-7.5" />
          </Label>
          <Input type="number" step="0.1" placeholder="e.g., 6.5" value={formData.soilPh || ""} onChange={(e) => onChange({ soilPh: +e.target.value })}
            className="bg-secondary border-border" />
        </div>

        {/* NPK */}
        <div className="space-y-2">
          <Label className="text-sm text-foreground">Nitrogen (kg/ha) <InfoTip text="Available nitrogen content" /></Label>
          <Input type="number" placeholder="e.g., 80" value={formData.nitrogen || ""} onChange={(e) => onChange({ nitrogen: +e.target.value })}
            className="bg-secondary border-border" />
        </div>
        <div className="space-y-2">
          <Label className="text-sm text-foreground">Phosphorus (kg/ha)</Label>
          <Input type="number" placeholder="e.g., 40" value={formData.phosphorus || ""} onChange={(e) => onChange({ phosphorus: +e.target.value })}
            className="bg-secondary border-border" />
        </div>
        <div className="space-y-2">
          <Label className="text-sm text-foreground">Potassium (kg/ha)</Label>
          <Input type="number" placeholder="e.g., 20" value={formData.potassium || ""} onChange={(e) => onChange({ potassium: +e.target.value })}
            className="bg-secondary border-border" />
        </div>

        {/* Weather */}
        <div className="space-y-2">
          <Label className="text-sm text-foreground flex items-center">
            <CloudRain className="h-4 w-4 mr-1 text-primary" /> Rainfall (mm) <InfoTip text="Last 30 days" />
          </Label>
          <Input type="number" placeholder="e.g., 600" value={formData.rainfall || ""} onChange={(e) => onChange({ rainfall: +e.target.value })}
            className="bg-secondary border-border" />
        </div>
        <div className="space-y-2">
          <Label className="text-sm text-foreground flex items-center">
            <Thermometer className="h-4 w-4 mr-1 text-primary" /> Temperature (°C)
          </Label>
          <Input type="number" placeholder="e.g., 25" value={formData.temperature || ""} onChange={(e) => onChange({ temperature: +e.target.value })}
            className="bg-secondary border-border" />
        </div>
        <div className="space-y-2">
          <Label className="text-sm text-foreground flex items-center">
            <Droplets className="h-4 w-4 mr-1 text-primary" /> Humidity (%)
          </Label>
          <Input type="number" placeholder="e.g., 65" value={formData.humidity || ""} onChange={(e) => onChange({ humidity: +e.target.value })}
            className="bg-secondary border-border" />
        </div>
      </div>
    </div>
  );
};

export default FarmForm;
