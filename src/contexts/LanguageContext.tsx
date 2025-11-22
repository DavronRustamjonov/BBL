import React, { createContext, useState, useEffect, ReactNode } from "react";
import { Language, Translations, getTranslations } from "../translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translations;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  // Get language from localStorage or default to 'en'
  const [language, setLanguageState] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem("rizq-language");
    return (savedLanguage as Language) || "en";
  });

  const [t, setT] = useState<Translations>(() => getTranslations(language));

  // Update translations when language changes
  useEffect(() => {
    setT(getTranslations(language));
    localStorage.setItem("rizq-language", language);
  }, [language]);

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
