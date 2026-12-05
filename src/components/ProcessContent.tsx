'use client';

import Reveal from './Reveal';
import { useT } from '@/i18n/LanguageContext';

export default function ProcessContent() {
  const t = useT();
  return (
    <div className="relative z-20 bg-white py-20 font-display dark:bg-neutral-950 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:px-8">
        <Reveal>
          <span className="inline-block -rotate-2 rounded-full border-2 border-[#0a2914] bg-white px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-[#0a2914] shadow-[0_3px_0_0_#0a2914]">
            {t.process.badge}
          </span>
          <h2 className="mt-6 max-w-[11ch] text-4xl font-medium sm:text-5xl leading-[1.15] tracking-tight text-neutral-900 dark:text-white">
            {t.process.title}
          </h2>
          <p className="mt-8 text-lg leading-8 text-neutral-600 dark:text-neutral-400">{t.process.description}</p>
          <p className="mt-10 border-l-4 border-brand-green pl-4 text-[0.95rem] leading-7 text-neutral-800 dark:text-neutral-200">
            {t.process.note}
          </p>
          <p className="mt-6 border-l-4 border-brand-green pl-4 text-[0.95rem] leading-7 text-neutral-800 dark:text-neutral-200">
            {t.process.aiNote}
          </p>
        </Reveal>

        <div>
          {/* Hand-drawn squiggle, as in the reference */}
          {/* Signature: a single-stroke cursive "A" flowing into a long line */}
          <svg className="h-14 w-full text-[#0a2914] dark:text-neutral-300" viewBox="0 0 560 60" fill="none" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
            <path
              d="M6 52 C 16 40, 26 14, 34 7 C 38 3, 41 9, 43 19 C 46 33, 50 45, 57 51 C 60 53, 54 41, 42 35 C 32 31, 19 32, 16 37 C 13 42, 32 42, 64 37 C 130 28, 210 35, 290 33 C 390 31, 470 32, 556 31"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <ol className="mt-4">
            {t.process.steps.map((step, index) => (
              <li key={index} className="border-b border-neutral-200 py-7 last:border-b-0 dark:border-neutral-800">
                <Reveal delay={index * 100} className="flex gap-5">
                  <span className="mt-1 inline-flex h-7 w-11 flex-shrink-0 items-center justify-center rounded-full border-2 border-[#0a2914] bg-[#dcf5e4] text-xs font-extrabold text-[#0a2914]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight text-neutral-900 dark:text-white">{step.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-7 text-neutral-600 dark:text-neutral-400">{step.description}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
