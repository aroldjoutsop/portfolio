'use client';

import Link from 'next/link';
import Reveal from './Reveal';
import { useT } from '@/i18n/LanguageContext';
import { contactConfig } from '@/config/contact';

export default function FinalCta() {
  const t = useT();
  const message = encodeURIComponent(
    "Bonjour Arol, j'ai un projet et j'aimerais démarrer avec vous."
  );
  const whatsappUrl = `https://wa.me/${contactConfig.phoneHref.replace('+', '')}?text=${message}`;

  return (
    <div className="bg-[radial-gradient(ellipse_75%_65%_at_30%_45%,#2b8c4c_0%,#1f7a3d_40%,#14532d_100%)]">
    <div className="relative z-20 font-display py-20 lg:py-24">
    <div className="mx-auto max-w-6xl px-6 lg:px-8">
      <Reveal variant="scale">
        <div>
          <div>
            <h2 className="text-4xl font-medium sm:text-5xl tracking-tight text-white">
              {t.finalCta.title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              {t.finalCta.description}
            </p>

            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-white px-6 py-2.5 text-xs font-bold uppercase tracking-[0.08em] transition-transform hover:-translate-y-0.5 bg-white text-[#0a2914] shadow-[0_3px_0_0_#0a2914]"
              >
                {t.finalCta.primaryBtn}
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-white px-6 py-2.5 text-xs font-bold uppercase tracking-[0.08em] transition-transform hover:-translate-y-0.5 text-white"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {t.finalCta.whatsappBtn}
              </a>
            </div>

            {/* Garanties — rassurent et lèvent les freins */}
            <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              {t.finalCta.guarantees.map((g, i) => (
                <li key={i} className="inline-flex items-center gap-2 text-sm font-medium text-white/80">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </div>
    </div>
    </div>
  );
}
