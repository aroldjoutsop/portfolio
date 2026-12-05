'use client';

import {
  Globe, Code2, Layers, Zap,
  Smartphone, Bell, CreditCard, Rocket,
  Boxes, Server, Database, ShieldCheck,
  Cloud, GitBranch, Container, Terminal,
  Gauge, Search, LineChart,
  Lightbulb, Palette, Bot, Wrench,
  type LucideIcon,
} from 'lucide-react';
import Reveal from './Reveal';
import { useT } from '@/i18n/LanguageContext';

// Per group, in dictionary order: main icon + 3 small icons on the rule line.
const icons: { main: LucideIcon; small: [LucideIcon, LucideIcon, LucideIcon] }[] = [
  { main: Globe, small: [Code2, Layers, Zap] },
  { main: Smartphone, small: [Bell, CreditCard, Rocket] },
  { main: Boxes, small: [Server, Database, ShieldCheck] },
  { main: Cloud, small: [GitBranch, Container, Terminal] },
  { main: Gauge, small: [Search, LineChart, Zap] },
  { main: Lightbulb, small: [Palette, Bot, Wrench] },
];

export default function SkillsContent() {
  const t = useT();
  return (
    <div className="relative z-20 bg-neutral-50 py-20 font-display dark:bg-neutral-900 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <span className="inline-block -rotate-2 rounded-full border-2 border-[#0a2914] bg-white px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-[#0a2914] shadow-[0_3px_0_0_#0a2914]">
            {t.skills.badge}
          </span>
          <h2 className="mt-6 text-4xl font-medium sm:text-5xl tracking-tight text-neutral-900 dark:text-white">{t.skills.title}</h2>
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {t.skills.groups.map((group, index) => {
            const { main: Main, small } = icons[index] ?? icons[0];
            return (
              <Reveal key={group.title} delay={index * 80}>
                <div className="flex items-center gap-1">
                  <div className="h-[2px] flex-1 bg-[#0a2914] dark:bg-neutral-400" />
                  {small.map((Icon, i) => (
                    <span
                      key={i}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0a2914] text-[#0a2914] shadow-[0_2px_0_0_#0a2914] ${
                        i === 2 ? 'bg-[#b6ecc6]' : 'bg-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2} />
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <Main className="h-11 w-11 flex-shrink-0 text-brand-green dark:text-brand-green-light" strokeWidth={1.5} />
                  <h3 className="text-xl font-medium leading-snug text-neutral-900 dark:text-white">{group.title}</h3>
                </div>

                <ul className="mt-6 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.95rem] leading-6 text-neutral-600 dark:text-neutral-400">
                      <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-green" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
