'use client';

import Image from 'next/image';
import Reveal from './Reveal';
import { useT } from '@/i18n/LanguageContext';
import { testimonialsConfig } from '@/config/testimonials';

export default function TestimonialsContent() {
  const t = useT();

  if (testimonialsConfig.items.length === 0) {
    return null;
  }

  return (
    <section className="relative z-20 font-display bg-neutral-50 py-20 dark:bg-neutral-900 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <span className="inline-block -rotate-2 rounded-full border-2 border-[#0a2914] bg-white px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-[#0a2914] shadow-[0_3px_0_0_#0a2914]">
            Testimonials
          </span>
          <h2 className="mt-6 text-4xl font-medium sm:text-5xl tracking-tight text-neutral-900 dark:text-white">
            {t.testimonials.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600 dark:text-neutral-400">
            {t.testimonials.description}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonialsConfig.items.map((item, index) => (
            <Reveal key={index} delay={index * 100} variant="scale" className="h-full">
              <figure className="flex h-full flex-col rounded-xl border-2 border-[#0a2914] bg-white p-6 shadow-[0_6px_0_0_#0a2914] transition-transform hover:-translate-y-1 dark:border-neutral-600 dark:bg-neutral-900">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#0a2914] bg-[#dcf5e4] text-[#0a2914]">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                    <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-2.2 1.8-4 4-4V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-2.2 1.8-4 4-4V8z" />
                  </svg>
                </span>
                <blockquote className="mt-4 flex-grow text-[0.95rem] leading-7 text-neutral-600 dark:text-neutral-400">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  {item.avatarUrl && (
                    <Image
                      src={item.avatarUrl}
                      alt={item.author}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full border-2 border-[#0a2914] object-cover"
                    />
                  )}
                  <div>
                    <div className="text-base font-medium text-neutral-900 dark:text-white">{item.author}</div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      {item.role}{item.company ? ` · ${item.company}` : ''}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
