import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Dictionary, Lang } from './types';
import { fr } from './fr';
import { en } from './en';
import { el } from './el';

export const dictionaries: Record<Lang, Dictionary> = { fr, en, el };

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'el', label: 'EL' },
];

const STORAGE_KEY = 'topos-demos:lang';

interface I18nContextValue {
  lang: Lang;
  t: Dictionary;
  setLang: (lang: Lang) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function initialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'fr' || stored === 'en' || stored === 'el') return stored;
    const nav = (navigator.language || 'fr').slice(0, 2);
    if (nav === 'fr' || nav === 'en' || nav === 'el') return nav;
  } catch {
    /* storage unavailable */
  }
  return 'fr';
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'el' ? 'el' : lang;
  }, [lang]);

  const value = useMemo<I18nContextValue>(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
