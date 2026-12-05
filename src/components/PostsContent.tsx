'use client';

import { articlesConfig } from "@/config/articles";
import Reveal from "./Reveal";
import { useT } from "@/i18n/LanguageContext";

export default function PostsContent() {
  const t = useT();
  return (
    <section className="bg-neutral-50 dark:bg-neutral-900">
    <div className="relative z-20 font-display py-20 lg:py-24">
    <div className="mx-auto max-w-6xl px-6 lg:px-8">
      <Reveal>
        <span className="inline-block -rotate-2 rounded-full border-2 border-[#0a2914] bg-white px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-[#0a2914] shadow-[0_3px_0_0_#0a2914]">
          {t.nav.articles}
        </span>
        <h2 className="mt-6 text-4xl font-medium sm:text-5xl tracking-tight text-neutral-900 dark:text-white">
          {t.articles.title}
        </h2>

        {/* Mention : sélection externe, pas mes articles */}
        <div className="mt-6 flex max-w-2xl gap-2 border-l-4 border-brand-green pl-4 text-[0.95rem] leading-7 text-neutral-700 dark:text-neutral-300">
          <span>{t.articles.disclaimer}</span>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {articlesConfig.items.map((article, index) => (
          <Reveal key={article.url} delay={index * 80} className="h-full">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-xl border-2 border-[#0a2914] bg-white p-6 shadow-[0_6px_0_0_#0a2914] transition-transform hover:-translate-y-1 dark:bg-neutral-900 dark:border-neutral-600"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-md border-2 border-[#0a2914]">
                <img
                  src={article.image}
                  alt={t.articles.items[index]?.title ?? ''}
                  loading="lazy"
                  className="w-full h-full object-cover "
                />
                <span className="absolute left-3 top-3 rounded-full border-2 border-[#0a2914] bg-white px-2.5 py-0.5 text-[0.7rem] font-bold text-[#0a2914]">
                  {article.source}
                </span>
              </div>

              <div className="flex flex-1 flex-col pt-5">
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-brand-green dark:text-[#b6ecc6]">
                  {t.articles.items[index]?.topic ?? ''}
                </span>
                <h3 className="mt-1.5 text-xl font-medium text-neutral-900 dark:text-white">
                  {t.articles.items[index]?.title ?? ''}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-7 text-neutral-600 dark:text-neutral-400 flex-1">
                  {t.articles.items[index]?.description ?? ''}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-green dark:text-[#b6ecc6]">
                  {t.articles.readMore}
                  <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H8m9 0v9" />
                  </svg>
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
    </div>
    </section>
  );
}
