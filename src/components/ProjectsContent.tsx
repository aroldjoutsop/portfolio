'use client';

import Image from "next/image";
import { projectsConfig } from '@/config/projects';
import Reveal from './Reveal';
import { useT } from '@/i18n/LanguageContext';

export default function ProjectsContent() {
  const t = useT();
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
            <Reveal key={index} delay={index * 90} className="h-full">
              <a
                href={project.href}
                target="_blank"
                className="group flex h-full flex-col rounded-xl border-2 border-[#0a2914] bg-white p-6 shadow-[0_6px_0_0_#0a2914] transition-transform hover:-translate-y-1 dark:border-neutral-600 dark:bg-neutral-900"
              >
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
                <span className="mt-5 flex items-center gap-2 text-xl font-medium text-neutral-900 group-hover:text-brand-green dark:text-white">
                  <span>{t.projects.items[index]?.title ?? ''}</span>
                  <svg className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
                <span className="mt-2 block text-[0.95rem] leading-7 text-neutral-600 dark:text-neutral-400">
                  {t.projects.items[index]?.description ?? ''}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
