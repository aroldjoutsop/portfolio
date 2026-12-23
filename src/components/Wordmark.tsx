'use client';

import Link from 'next/link';
import { useLanguage } from '@/i18n/LanguageContext';
import { localePath } from '@/i18n/locale';

interface WordmarkProps {
  className?: string;
  /** Lighter palette for sitting directly on the dark hero backdrop. */
  transparent?: boolean;
}

/**
 * Arol Djoutsop brand wordmark.
 * "Arol" in brand green, "Djoutsop" in brand orange, echoing the AD hexagon logo.
 */
export default function Wordmark({ className = '', transparent = false }: WordmarkProps) {
  const { lang } = useLanguage();
  return (
    <Link
      href={localePath(lang, '/')}
      className={`group relative z-30 inline-flex items-center gap-2 font-semibold whitespace-nowrap select-none ${className}`}
    >
      <img
        src="/assets/images/logo-132.webp"
        alt=""
        width={44}
        height={44}
        className={`object-contain group-hover:-rotate-12 group-hover:scale-[1.1] ease-in-out duration-300 ${
          transparent ? 'w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white p-1 shadow-[0_3px_0_0_#0a2914]' : 'w-8 h-8 rounded-md'
        }`}
      />
      <span className="flex flex-col leading-none">
        {transparent ? (
          <span className="text-[0.95rem] font-bold tracking-tight text-white sm:text-base">Arol Djoutsop</span>
        ) : (
          <span className="text-base tracking-tight">
            <span className="text-brand-green dark:text-brand-green-light">Arol</span>
            <span className="text-brand-500">Djoutsop</span>
          </span>
        )}
        <span className={`mt-1 text-[0.62rem] font-medium uppercase tracking-[0.12em] ${transparent ? 'text-white/75' : 'text-neutral-400 dark:text-neutral-500'}`}>
          Dejesus
        </span>
      </span>
    </Link>
  );
}
