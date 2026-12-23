'use client';

import { articlesConfig } from "@/config/articles";
import Reveal from "./Reveal";
import { BLOG_URL, blogPosts } from "@/config/blog";
import { useLanguage } from "@/i18n/LanguageContext";

export default function PostsContent() {
  const { lang, t } = useLanguage();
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

        <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600 dark:text-neutral-400">
          {t.articles.description}
        </p>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {blogPosts.map((post, index) => (
          <Reveal key={post.path} delay={(index % 3) * 80} className="h-full">
            <a
              href={`${BLOG_URL}${post.path}`}
              hrefLang="fr"
              className="group flex h-full flex-col rounded-xl border-2 border-[#0a2914] bg-white p-6 shadow-[0_6px_0_0_#0a2914] transition-transform hover:-translate-y-1 dark:bg-neutral-900 dark:border-neutral-600"
            >
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-brand-green dark:text-[#b6ecc6]">
                {post[lang].topic}
              </span>
              <h3 lang="fr" className="mt-2 text-xl font-medium text-neutral-900 dark:text-white">
                {post.title}
              </h3>
              <p className="mt-2 flex-1 text-[0.95rem] leading-7 text-neutral-600 dark:text-neutral-400">
                {post[lang].description}
              </p>
              <span className="mt-4 text-sm font-bold text-brand-green dark:text-[#b6ecc6]">{t.articles.readMore}</span>
            </a>
          </Reveal>
        ))}
      </div>

      <a
        href={BLOG_URL}
        hrefLang="fr"
        className="mx-auto mt-12 flex w-fit items-center rounded-full border-2 border-[#0a2914] bg-brand-green px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-[0_3px_0_0_#0a2914] transition-transform hover:-translate-y-0.5"
      >
        {t.articles.allPosts}
      </a>

      {/* Sélection externe : ce ne sont pas mes articles */}
      <div className="mt-16 border-t border-neutral-200 pt-8 dark:border-neutral-800">
        <h3 className="text-xl font-medium text-neutral-900 dark:text-white">{t.articles.readsTitle}</h3>
        <p className="mt-2 text-[0.95rem] leading-7 text-neutral-600 dark:text-neutral-400">{t.articles.disclaimer}</p>
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
          {articlesConfig.items.map((article, index) => (
            <li key={article.url}>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-2.5 text-[0.95rem] text-neutral-900 underline-offset-4 hover:underline dark:text-white"
              >
                {t.articles.items[index]?.title}
                <span className="text-neutral-500 dark:text-neutral-400"> · {article.source}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
    </div>
    </section>
  );
}
