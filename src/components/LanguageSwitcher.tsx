import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language";
import type { Language } from "@/lib/translations";

export function LanguageSwitcher({ onChange }: { onChange: (language: Language) => void }) {
  const { language } = useLanguage();
  return (
    <div
      role="group"
      aria-label={language === "ka" ? "ენის არჩევა" : language === "ru" ? "Выбор языка" : "Choose language"}
      className="flex shrink-0 items-center rounded-md border border-primary/30 bg-card/70 px-1"
    >
      <Button
        variant="ghost"
        size="sm"
        lang="ka"
        aria-label="ქართული"
        aria-pressed={language === "ka"}
        onClick={() => onChange("ka")}
        className={language === "ka" ? "px-2 text-gold-glow" : "px-2 text-muted-foreground"}
      >
        ქარ
      </Button>
      <span aria-hidden="true" className="text-primary/40">
        |
      </span>
      <Button
        variant="ghost"
        size="sm"
        lang="en"
        aria-label="English"
        aria-pressed={language === "en"}
        onClick={() => onChange("en")}
        className={language === "en" ? "px-2 text-gold-glow" : "px-2 text-muted-foreground"}
      >
        EN
      </Button>
      <span aria-hidden="true" className="text-primary/40">|</span>
      <Button variant="ghost" size="sm" lang="ru" aria-label="Русский"
        aria-pressed={language === "ru"} onClick={() => onChange("ru")}
        className={language === "ru" ? "px-2 text-gold-glow" : "px-2 text-muted-foreground"}>RU</Button>
    </div>
  );
}
