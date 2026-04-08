import { Globe, Leaf, Mic } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="text-center py-8 px-4">
      <div className="flex items-center justify-center gap-3 mb-2">
        <Leaf className="h-10 w-10 text-primary" />
        <h1 className="text-3xl md:text-4xl font-extrabold text-gradient tracking-tight">
          AGRO VISION 2.0
        </h1>
      </div>
      <p className="text-muted-foreground text-base md:text-lg mb-6">
        Smart Yield Prediction & Crop Recommendation
      </p>
      <div className="flex items-center justify-center gap-3">
        <Select defaultValue="en">
          <SelectTrigger className="w-[140px] bg-card border-border">
            <Globe className="h-4 w-4 mr-2 text-primary" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="hi">Hindi</SelectItem>
            <SelectItem value="ta">Tamil</SelectItem>
            <SelectItem value="te">Telugu</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon" className="border-border bg-card hover:bg-secondary">
          <Mic className="h-4 w-4 text-primary" />
        </Button>
      </div>
    </header>
  );
};

export default Header;
