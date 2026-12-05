'use client';

import { statsConfig } from '@/config/stats';
import Reveal from './Reveal';
import Counter from './Counter';
import { useT } from '@/i18n/LanguageContext';

export default function StatsContent() {
  const t = useT();
  return (
    <section className="relative z-20 font-display bg-neutral-50 py-20 dark:bg-neutral-900 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Chiffres clés */}
        <div className="grid grid-cols-2 gap-y-10 sm:grid-cols-4 sm:divide-x sm:divide-neutral-200 dark:sm:divide-neutral-700">
          {statsConfig.stats.map((stat, index) => (
            <Reveal key={index} delay={index * 100} className="px-4 sm:px-8">
              <div className="text-5xl font-medium tracking-tight text-neutral-900 dark:text-white">
                <Counter value={stat.number} plus={stat.plus} />
              </div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
                {t.stats.labels[index] ?? stat.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
