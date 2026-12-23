'use client';

import { usePathname } from 'next/navigation';
import { useLanguage } from '@/i18n/LanguageContext';
import { switchLocalePath } from '@/i18n/locale';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
] as const;

export default function LanguageSwitcher() {
  const { lang } = useLanguage();
  const pathname = usePathname();

  return (
    <div className="inline-flex items-center rounded-full border border-white/40 p-0.5 text-[0.7rem] font-bold">
      {languages.map(({ code, name }) => (
        <a
          key={code}
          href={switchLocalePath(pathname, code)}
          hrefLang={code}
          title={name}
          aria-current={lang === code ? 'true' : undefined}
          className={`px-2.5 py-1 rounded-full uppercase transition-colors ${
            lang === code ? 'bg-white text-[#14532d]' : 'text-white/80 hover:text-white'
          }`}
        >
          {code}
        </a>
      ))}
    </div>
  );
}
