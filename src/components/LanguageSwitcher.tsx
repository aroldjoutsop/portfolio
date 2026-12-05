'use client';

import { useLanguage } from '@/i18n/LanguageContext';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const button = (code: 'fr' | 'en') =>
    `px-2.5 py-1 rounded-full transition-colors ${
      lang === code ? 'bg-white text-[#14532d]' : 'text-white/80 hover:text-white'
    }`;

  return (
    <div className="inline-flex items-center rounded-full border border-white/40 p-0.5 text-[0.7rem] font-bold">
      <button type="button" onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={button('en')}>
        EN
      </button>
      <button type="button" onClick={() => setLang('fr')} aria-pressed={lang === 'fr'} className={button('fr')}>
        FR
      </button>
    </div>
  );
}
