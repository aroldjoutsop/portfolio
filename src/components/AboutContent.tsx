'use client';

import Image from "next/image";
import { aboutConfig } from "@/config/about";
import { useT } from "@/i18n/LanguageContext";

export default function AboutContent() {
  const t = useT();
  return (
    <>
    <section className="relative z-20 w-full bg-neutral-50 dark:bg-neutral-900 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[340px_1fr] lg:gap-16 lg:px-8">
        {/* Polaroid-style photo card: dark border, hard offset shadow */}
        <div className="mx-auto w-full max-w-[340px] self-start rounded-xl border-2 border-[#0a2914] bg-white p-3 pb-12 shadow-[0_6px_0_0_#0a2914] lg:mt-16">
          <div className="relative aspect-[3/4] overflow-hidden rounded-md border-2 border-[#0a2914]">
            <Image
              src="/assets/images/about/arol.jpg"
              alt="Arol Djoutsop"
              fill
              sizes="(max-width: 1024px) 90vw, 340px"
              className="object-cover saturate-[.6]"
            />
          </div>
        </div>

        <div className="font-display">
          <span className="inline-block -rotate-2 rounded-full border-2 border-[#0a2914] bg-white px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-[#0a2914] shadow-[0_3px_0_0_#0a2914]">
            {t.about.title}
          </span>
          <h2 className="mt-8 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-[2.1rem]">
            {t.about.headingLead}{' '}
            <span className="text-brand-green dark:text-brand-green-light">{t.about.headingHighlight}</span>.
          </h2>

          <div className="mt-6 space-y-6 text-base leading-8 text-neutral-600 dark:text-neutral-400 sm:text-[1.05rem]">
            <p>{t.about.description}</p>
            <p>
              {t.about.bio.map((seg, i) =>
                seg.b ? (
                  <strong key={i} className="font-bold text-neutral-900 dark:text-white">{seg.t}</strong>
                ) : (
                  <span key={i}>{seg.t}</span>
                )
              )}
            </p>
            <p className="leading-[2.6]">
              {t.about.productsLead}{' '}
              {aboutConfig.products.map((product, i) => (
                <span key={product.name}>
                  {i > 0 && (i === aboutConfig.products.length - 1 ? ` ${t.about.productsAnd} ` : ', ')}
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border-2 border-[#0a2914] bg-[#dcf5e4] px-2 py-0.5 font-bold leading-6 text-[#0a2914] shadow-[0_3px_0_0_#0a2914] transition-transform hover:-translate-y-0.5"
                  >
                    {product.name}
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 17L17 7M17 7H8m9 0v9" />
                    </svg>
                  </a>
                </span>
              ))}
              {t.about.productsTail}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="relative z-20 w-full bg-neutral-50 font-display pt-0 pb-20 dark:bg-neutral-900 lg:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row md:gap-16 lg:px-8">
        <div className="min-w-0 flex-1">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white">
            {t.about.experienceTitle}
          </h2>
          <div className="mt-10 ml-2 border-l-2 border-[#0a2914] dark:border-neutral-600">
            {t.about.experience.map((item, index) => (
              <div key={index} className="relative pb-10 pl-8 last:pb-0">
                <span className="absolute left-0 top-1 h-4 w-4 -translate-x-[9px] rounded-full border-2 border-[#0a2914] bg-[#dcf5e4] dark:border-neutral-600" aria-hidden="true" />
                <span className="inline-block rounded-full border-2 border-[#0a2914] bg-white px-3 py-0.5 text-xs font-extrabold text-[#0a2914]">
                  {item.period}
                </span>
                <h3 className="mt-3 text-xl font-medium text-neutral-900 dark:text-white">{item.role}</h3>
                <p className="mt-1 font-bold text-neutral-900 dark:text-neutral-100">{item.company}</p>
                <p className="mt-2 text-[0.95rem] leading-7 text-neutral-600 dark:text-neutral-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full self-start rounded-xl border-2 border-[#0a2914] bg-white p-6 shadow-[0_6px_0_0_#0a2914] dark:border-neutral-600 dark:bg-neutral-900 md:w-[340px] md:flex-shrink-0">
          <h2 className="text-3xl font-medium tracking-tight text-neutral-900 dark:text-white">{t.about.connectTitle}</h2>
          <p className="mt-4 text-lg leading-8 text-neutral-600 dark:text-neutral-400">
            {(() => {
              const [before, after] = t.about.connectDescription.split(t.about.connectEmailText);
              return (
                <>
                  {before}
                  <a href={aboutConfig.connect.links.email.url} className="font-bold text-brand-green underline underline-offset-4 dark:text-brand-green-light">
                    {t.about.connectEmailText}
                  </a>
                  {after}
                </>
              );
            })()}
          </p>
        </div>
      </div>
    </section>
    </>
  );
}