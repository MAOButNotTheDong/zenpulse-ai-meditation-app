import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { getLocales } from 'expo-localization';
import translations, { Language, TranslationKey } from '../constants/i18n';

const getSystemLanguage = (): Language => {
  const locale = getLocales()[0]?.languageCode ?? 'en';
  return locale === 'ru' ? 'ru' : 'en';
};

interface LanguageContextType {
  language: Language;
  t: (key: TranslationKey) => string;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'ru',
  t: (key) => key,
  toggleLanguage: () => {},
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(getSystemLanguage);

  const t = useCallback(
    (key: TranslationKey): string => translations[language][key],
    [language],
  );

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'ru' ? 'en' : 'ru'));
  }, []);

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};
