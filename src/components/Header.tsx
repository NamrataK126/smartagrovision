import { Globe, Leaf, Mic, MicOff } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState, useRef, useCallback } from "react";
import { speechLangCodes } from "@/lib/translations";
import type { Language } from "@/lib/translations";
import { toast } from "sonner";

interface HeaderProps {
  onVoiceResult?: (text: string) => void;
}

const Header = ({ onVoiceResult }: HeaderProps) => {
  const { lang, setLang, t } = useLanguage();
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const toggleVoice = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error(t("voiceNotSupported"));
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = speechLangCodes[lang];
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const text = event.results[0][0].transcript;
      onVoiceResult?.(text);
      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
    toast.info(t("listeningMsg"));
  }, [lang, listening, onVoiceResult, t]);

  return (
    <header className="text-center py-8 px-4">
      <div className="flex items-center justify-center gap-3 mb-2">
        <Leaf className="h-10 w-10 text-primary" />
        <h1 className="text-3xl md:text-4xl font-extrabold text-gradient tracking-tight">
          {t("title")}
        </h1>
      </div>
      <p className="text-muted-foreground text-base md:text-lg mb-6">
        {t("subtitle")}
      </p>
      <div className="flex items-center justify-center gap-3">
        <Select value={lang} onValueChange={(v) => setLang(v as Language)}>
          <SelectTrigger className="w-[140px] bg-card border-border">
            <Globe className="h-4 w-4 mr-2 text-primary" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="hi">हिन्दी</SelectItem>
            <SelectItem value="ta">தமிழ்</SelectItem>
            <SelectItem value="te">తెలుగు</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          size="icon"
          onClick={toggleVoice}
          className={`border-border bg-card hover:bg-secondary ${listening ? "border-primary bg-primary/10 animate-pulse" : ""}`}
        >
          {listening ? <MicOff className="h-4 w-4 text-destructive" /> : <Mic className="h-4 w-4 text-primary" />}
        </Button>
      </div>
    </header>
  );
};

export default Header;
