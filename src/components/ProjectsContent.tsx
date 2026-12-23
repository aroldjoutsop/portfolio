'use client';

import { useState } from "react";
import Image from "next/image";
import { projectsConfig } from '@/config/projects';
import Reveal from './Reveal';
import { useT } from '@/i18n/LanguageContext';

const INITIAL_COUNT = 9;

export default function ProjectsContent() {
  const t = useT();
  const [showAll, setShowAll] = useState(false);
  return (
    <section className="relative z-20 font-display bg-white py-20 dark:bg-neutral-950 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <span className="inline-block -rotate-2 rounded-full border-2 border-[#0a2914] bg-white px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-[#0a2914] shadow-[0_3px_0_0_#0a2914]">
            {t.nav.projects}
          </span>
          <h2 className="mt-6 text-4xl font-medium sm:text-5xl tracking-tight text-neutral-900 dark:text-white">
            {t.projects.title}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600 dark:text-neutral-400">
            {t.projects.description}
          </p>
        </Reveal>

        <div className="mt-14 grid w-full grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projectsConfig.items.map((project, index) => (
            <Reveal key={index} delay={(index % 3) * 90} className={`h-full ${!showAll && index >= INITIAL_COUNT ? 'hidden' : ''}`}>
              {/* Card = stretched title link, so store buttons can be separate links (no nested <a>) */}
              <div className="group relative flex h-full flex-col rounded-xl border-2 border-[#0a2914] bg-white p-6 shadow-[0_6px_0_0_#0a2914] transition-transform hover:-translate-y-1 dark:border-neutral-600 dark:bg-neutral-900">
                <span className="relative block w-full">
                  <span className="block w-full overflow-hidden rounded-md border-2 border-[#0a2914]">
                    <Image
                      src={project.imageUrl}
                      alt={t.projects.items[index]?.title ?? ''}
                      width={800}
                      height={450}
                      className="aspect-[16/9] h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </span>
                  {'gallery' in project && project.gallery[0] && (
                    <span className="absolute -bottom-3 -right-3 block w-2/5 overflow-hidden rounded-md border-2 border-[#0a2914] bg-white shadow-[0_3px_0_0_#0a2914]">
                      <Image
                        src={project.gallery[0]}
                        alt=""
                        width={320}
                        height={180}
                        className="aspect-[16/9] h-auto w-full object-cover"
                      />
                    </span>
                  )}
                </span>
                <h3 className="mt-5 text-xl font-medium">
                {project.href === '#' ? (
                  // No public link (private/client app): title only, card not clickable.
                  <span className="block text-neutral-900 dark:text-white">
                    {t.projects.items[index]?.title ?? ''}
                  </span>
                ) : (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-medium text-neutral-900 after:absolute after:inset-0 after:rounded-xl group-hover:text-brand-green dark:text-white"
                  >
                    <span>{t.projects.items[index]?.title ?? ''}</span>
                    <svg className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </a>
                )}
                </h3>
                <span className="mt-2 block text-[0.95rem] leading-7 text-neutral-600 dark:text-neutral-400">
                  {t.projects.items[index]?.description ?? ''}
                </span>
                {'stores' in project && (
                  <span className="relative z-10 mt-5 flex flex-wrap gap-2">
                    <a
                      href={project.stores.appStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0a2914] bg-[#0a2914] px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_3px_0_0_#000] transition-transform hover:-translate-y-0.5"
                    >
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.17-1.54 2.66-.39 6.6 1.1 8.76.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.32-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.56-1.23z" />
                      </svg>
                      App Store
                    </a>
                    <a
                      href={project.stores.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0a2914] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0a2914] shadow-[0_3px_0_0_#0a2914] transition-transform hover:-translate-y-0.5"
                    >
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M3.6 2.3c-.2.2-.3.6-.3 1v17.4c0 .4.1.8.3 1l9.7-9.7L3.6 2.3zm10.8 10.8l2.6 2.6-11.1 6.4 8.5-9zm3.7-3.7l2.9 1.7c.8.5.8 1.3 0 1.8l-2.9 1.7-2.8-2.6 2.8-2.6zM5.9 1.9l11.1 6.4-2.6 2.6-8.5-9z" />
                      </svg>
                      Google Play
                    </a>
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        {!showAll && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="mx-auto mt-12 flex items-center rounded-full border-2 border-[#0a2914] bg-brand-green px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-[0_3px_0_0_#0a2914] transition-transform hover:-translate-y-0.5"
          >
            {t.projects.showAll} ({projectsConfig.items.length})
          </button>
        )}
      </div>
    </section>
  );
}
