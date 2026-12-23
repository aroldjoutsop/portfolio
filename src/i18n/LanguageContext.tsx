'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { fr, type Dictionary } from './fr';
import { en } from './en';
import type { Lang } from './locale';

const dictionaries: Record<Lang, Dictionary> = { fr, en };

const LanguageContext = createContext<{ lang: Lang; t: Dictionary }>({ lang: 'fr', t: fr });

/** La langue vient de l'adresse (/ ou /en/), pour que chaque version soit indexable. */
export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <LanguageContext.Provider value={{ lang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/** Raccourci pour n'obtenir que le dictionnaire actif. */
export function useT(): Dictionary {
  return useContext(LanguageContext).t;
}
