'use client';

import Link from 'next/link';
import Reveal from './Reveal';
import { useLanguage } from '@/i18n/LanguageContext';
import { localePath } from '@/i18n/locale';

// Une icône par service, dans l'ordre des items du dictionnaire.
const icons = [
  // Web
  <path key="web" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6zm0 3h18M7 6.5h.01M10 6.5h.01" />,
  // Mobile
  <path key="mobile" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 4a2 2 0 012-2h6a2 2 0 012 2v16a2 2 0 01-2 2H9a2 2 0 01-2-2V4zm4 15h2" />,
  // SEO
  <path key="seo" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />,
  // Deploy
  <path key="deploy" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 17l6-6-6-6m8 14h8" />,
  // Video & visuals
  <path key="video" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 10l5-3v10l-5-3M5 6h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z" />,
];

export default function ServicesContent() {
  const { lang, t } = useLanguage();
  return (
    <section className="relative z-20 font-display bg-white py-20 dark:bg-neutral-950 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <span className="inline-block -rotate-2 rounded-full border-2 border-[#0a2914] bg-white px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-[#0a2914] shadow-[0_3px_0_0_#0a2914]">
            Services
          </span>
          <h2 className="mt-6 text-4xl font-medium sm:text-5xl tracking-tight text-neutral-900 dark:text-white">
            {t.services.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600 dark:text-neutral-400">
            {t.services.description}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {t.services.items.map((service, index) => (
            <Reveal key={index} delay={index * 100} variant="scale" className={`h-full ${index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${index === 4 ? 'sm:col-span-2' : ''}`}>
              <div className="flex h-full flex-col rounded-xl border-2 border-[#0a2914] bg-white p-6 shadow-[0_6px_0_0_#0a2914] transition-transform hover:-translate-y-1 dark:border-neutral-600 dark:bg-neutral-900">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#0a2914] bg-[#dcf5e4] text-[#0a2914]">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    {icons[index] ?? icons[0]}
                  </svg>
                </div>
                <h3 className="mt-5 text-xl font-medium text-neutral-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2 flex-grow text-[0.95rem] leading-7 text-neutral-600 dark:text-neutral-400">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {service.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-green" />
                      <span className="text-[0.95rem] leading-6 text-neutral-600 dark:text-neutral-400">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href={localePath(lang, '/seo-geo/')}
            className="inline-flex items-center gap-1 font-bold text-brand-green underline underline-offset-4"
          >
            {t.services.geoLink} →
          </Link>
        </div>

        <Reveal delay={200} className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <span className="text-lg font-medium text-neutral-800 dark:text-neutral-200">
            {t.services.ctaText}
          </span>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#0a2914] bg-brand-green px-6 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-[0_3px_0_0_#0a2914] transition-transform hover:-translate-y-0.5"
          >
            {t.services.ctaButton}
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
