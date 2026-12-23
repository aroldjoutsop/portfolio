'use client';

import Link from "next/link";
import Image from "next/image";
import { useT } from '@/i18n/LanguageContext';

// Neo-brutalist sticker look from the reference: white pill, dark border, hard offset shadow.
const sticker =
  'inline-flex items-center gap-2 rounded-full border-2 border-[#0a2914] bg-white px-4 py-1.5 text-sm font-bold text-[#0a2914] shadow-[3px_4px_0_0_#0a2914]';

export default function HomeContent() {
  const t = useT();
  return (
    <div className="relative flex-1 flex items-center overflow-hidden font-display pt-32 pb-20 lg:pt-40 lg:pb-28">
      {/* Single-hue backdrop with a soft lighter halo, like the reference */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_65%_at_30%_45%,#2b8c4c_0%,#1f7a3d_40%,#14532d_100%)]" />

      <div className="relative flex w-full max-w-6xl flex-col mx-auto px-5 sm:px-6 lg:block lg:px-8">
        {/* Photo: black & white, no frame, fading into the background (below the text on mobile) */}
        <div className="relative order-last mt-14 h-[22rem] sm:h-[28rem] lg:order-none lg:mt-0 lg:absolute lg:right-0 lg:top-12 lg:h-[560px] lg:w-[460px]">
          <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_75%,transparent)] lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]">
            <Image
              src="/assets/images/about/arol-hero.webp"
              alt={t.hero.photoAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover object-[center_70%] grayscale lg:object-bottom lg:scale-[1.45] lg:origin-[55%_90%]"
              priority
            />
          </div>
          <span className={`${sticker} absolute -rotate-[8deg] left-4 top-[30%] lg:-left-16`}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 001-9.9 6 6 0 00-11.3-2A4.5 4.5 0 003 15z" />
            </svg>
            {t.hero.chipCloud}
          </span>
          <span className={`${sticker} absolute rotate-[4deg] left-10 top-[58%] lg:-left-24`}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            {t.hero.chipAI}
          </span>
        </div>

        <div className="relative z-10 max-w-[620px]">
          <span className={`${sticker} -rotate-3`}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {t.hero.locationBadge}
          </span>

          <p className="mt-8 text-base font-medium leading-relaxed text-white/85 sm:mt-10 sm:text-lg">{t.hero.intro}</p>

          <h1 className="mt-6 text-[2.15rem] font-medium leading-[1.2] tracking-tight text-white sm:text-5xl lg:text-[3.3rem]">
            {t.hero.iAm} Arol Djoutsop.
            <br />
            {t.hero.taglineBefore}{' '}
            <span className="inline-block rounded-lg border-2 border-[#0a2914] bg-[#b6ecc6] px-3 text-[#0a2914] shadow-[0_4px_0_0_#0a2914]">
              {t.hero.taglineHighlight}
            </span>{' '}
            {t.hero.taglineAfter}
          </h1>
          <p className="mt-4 text-2xl font-medium tracking-tight text-white sm:text-3xl">{t.hero.taglineSub}</p>

          {t.hero.description.map((paragraph, index) => (
            <p key={index} className="mt-5 text-base leading-7 text-white/80 sm:text-lg">
              {paragraph}
            </p>
          ))}

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#0a2914] shadow-[0_3px_0_0_#0a2914] transition-transform hover:-translate-y-0.5"
            >
              {t.hero.btnAbout}
            </Link>
            <Link
              href="#posts"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white px-6 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-[0_3px_0_0_#0a2914] transition-transform hover:-translate-y-0.5"
            >
              {t.hero.btnPosts}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
