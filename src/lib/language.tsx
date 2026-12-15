import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_LANGUAGE, translate, type Language } from "./translations";

const LanguageContext = createContext({
  language: DEFAULT_LANGUAGE,
  setLanguage: (_language: Language) => {},
  t: (text: string) => translate(DEFAULT_LANGUAGE, text),
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(DEFAULT_LANGUAGE);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: (text) => translate(language, text) }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
