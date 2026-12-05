'use client';

import { clientsConfig } from '@/config/clients';
import { useT } from '@/i18n/LanguageContext';

export default function TrustBand() {
  const t = useT();

  return (
    <section className="relative z-20 bg-neutral-50 py-16 font-display dark:bg-neutral-900">
      <p className="px-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
        {t.trust.label}
      </p>

      <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-6 px-6 sm:gap-x-14 sm:gap-y-10">
        {clientsConfig.items.map((client) => (
          <li key={client.name} title={client.name}>
            {client.logo ? (
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                className="h-12 w-auto object-contain grayscale opacity-70 transition hover:grayscale-0 hover:opacity-100"
              />
            ) : (
              <span className="text-lg sm:text-2xl font-extrabold tracking-tight text-neutral-500 transition-colors hover:text-neutral-800 dark:text-neutral-500 dark:hover:text-neutral-200">
                {client.short}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
