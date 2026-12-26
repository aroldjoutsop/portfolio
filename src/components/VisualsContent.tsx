'use client';

import Image from 'next/image';
import { videoRows } from '@/config/videos';
import { visuals } from '@/config/visuals';
import { useLanguage } from '@/i18n/LanguageContext';
import Reveal from './Reveal';

export default function VisualsContent() {
  const { lang, t } = useLanguage();
  return (
    <section className="relative z-20 font-display bg-neutral-50 py-20 dark:bg-neutral-900 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <span className="inline-block -rotate-2 rounded-full border-2 border-[#0a2914] bg-white px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-[#0a2914] shadow-[0_3px_0_0_#0a2914]">
            {t.visuals.badge}
          </span>
          <h2 className="mt-6 text-4xl font-medium sm:text-5xl tracking-tight text-neutral-900 dark:text-white">
            {t.visuals.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600 dark:text-neutral-400">
            {t.visuals.description}
          </p>
        </Reveal>

        <h3 className="mt-14 text-2xl font-medium text-neutral-900 dark:text-white">{t.visuals.videosTitle}</h3>
        {/* Small screens: one dense grid, so vertical videos pair up across rows. */}
        <div className="mt-6 grid grid-flow-dense grid-cols-2 gap-4 sm:gap-6 lg:flex lg:flex-col">
        {videoRows.map((row, rowIndex) => (
          <div key={rowIndex} className="contents lg:flex lg:gap-6">
            {row.map((video) => (
              // Growing by aspect ratio gives every video of a row the same height.
              <figure
                key={video.src}
                style={{ flexGrow: video.width / video.height }}
                className={`min-w-0 basis-0 ${video.width > video.height ? 'col-span-2' : ''}`}
              >
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={video.poster}
                  width={video.width}
                  height={video.height}
                  aria-label={video[lang].title}
                  className="h-auto w-full rounded-xl border-2 border-[#0a2914] bg-black dark:border-neutral-600"
                >
                  <source src={video.src} type="video/mp4" />
                </video>
                <figcaption className="mt-3">
                  <span className="block font-medium text-neutral-900 dark:text-white">{video[lang].title}</span>
                  <span className="mt-1 block text-sm leading-6 text-neutral-600 dark:text-neutral-400">{video[lang].description}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
        </div>

        <h3 className="mt-14 text-2xl font-medium text-neutral-900 dark:text-white">{t.visuals.postersTitle}</h3>
        {/* Columns keep each poster at its own ratio, uncropped. Click opens it full size. */}
        <div className="mt-6 columns-2 gap-4 sm:gap-6 lg:columns-4">
          {visuals.map((visual) => (
            <a
              key={visual.src}
              href={visual.src}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-4 block break-inside-avoid overflow-hidden rounded-xl border-2 border-[#0a2914] bg-white transition-transform hover:-translate-y-1 dark:border-neutral-600 sm:mb-6"
            >
              <Image src={visual.src} alt={visual[lang]} width={visual.width} height={visual.height} className="h-auto w-full" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
