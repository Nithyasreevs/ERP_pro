import { createContext, useContext, useEffect, useState } from 'react';
import { EN_STRINGS } from './en';
import { TA_STRINGS } from './ta';

const DICTIONARIES = {
  en: EN_STRINGS,
  ta: TA_STRINGS,
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('erp_lang');
      if (saved === 'en' || saved === 'ta') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  useEffect(() => {
    try {
      localStorage.setItem('erp_lang', lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
  }, [lang]);

  const t = DICTIONARIES[lang] || EN_STRINGS;

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
