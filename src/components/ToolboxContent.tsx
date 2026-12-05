'use client';

import Reveal from './Reveal';
import { statsConfig } from '@/config/stats';
import { useT } from '@/i18n/LanguageContext';

export default function ToolboxContent() {
  const t = useT();
  return (
    <div className="relative z-20 bg-neutral-50 py-20 font-display dark:bg-neutral-900 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <h2 className="text-4xl font-medium sm:text-5xl tracking-tight text-neutral-900 dark:text-white">{t.toolbox.title}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600 dark:text-neutral-400">{t.toolbox.description}</p>
        </Reveal>

        <div className="mt-12">
          {statsConfig.toolGroups.map((tools, index) => (
            <Reveal
              key={index}
              delay={index * 80}
              className="grid gap-5 border-t border-neutral-200 py-8 dark:border-neutral-800 md:grid-cols-[250px_1fr]"
            >
              <h3 className="text-xl font-medium leading-snug text-neutral-900 dark:text-white">{t.toolbox.groups[index]}</h3>
              <ul className="flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <li
                    key={tool.name}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#0a2914] bg-white px-3.5 py-1.5 text-sm font-bold text-[#0a2914] shadow-[0_3px_0_0_#0a2914]"
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: tool.color }} />
                    {tool.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
