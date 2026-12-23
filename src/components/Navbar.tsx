'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import Wordmark from './Wordmark';
import { globalConfig } from '@/config/global';
import { useLanguage } from '@/i18n/LanguageContext';
import { localePath } from '@/i18n/locale';

export default function Navbar() {
  const { lang, t } = useLanguage();
  const navLabel: Record<string, string> = {
    home: t.nav.home,
    services: t.nav.services,
    projects: t.nav.projects,
    posts: t.nav.articles,
    about: t.nav.about,
    contact: t.nav.contact,
  };
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = /^\/(en\/?)?$/.test(pathname);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Solidify the header once the page is scrolled a little
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: highlight the nav item of the section currently in view
  useEffect(() => {
    const sections = globalConfig.navigation.items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 select-none font-display transition-colors duration-300 ${
        // Transparent only over the home hero; solid on every other page (light page tops).
        scrolled || !isHome ? 'bg-[#14532d]/95 backdrop-blur-md shadow-lg shadow-black/10' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-5">
          <Wordmark transparent />

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-8">
            {globalConfig.navigation.items.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.href}
                  href={localePath(lang, item.href)}
                  className={`relative py-1 text-[0.8rem] font-semibold uppercase tracking-[0.08em] transition-colors ${
                    isActive ? 'text-white' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {navLabel[item.id]}
                  {isActive && <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-white" />}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <LanguageSwitcher />
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>

            <Link
              href={localePath(lang, '/#contact')}
              className="hidden sm:inline-flex items-center rounded-full border-2 border-white px-5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-[0_3px_0_0_#0a2914] transition-colors hover:bg-white hover:text-[#14532d]"
            >
              {t.header.contactBtn}
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-white hover:bg-white/10 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            isMenuOpen ? 'visible max-h-[32rem] opacity-100 mt-2' : 'invisible max-h-0 opacity-0'
          }`}
        >
          <div className="mb-3 rounded-xl border-2 border-[#0a2914] bg-[#14532d] p-2 shadow-[0_6px_0_0_#0a2914] flex flex-col gap-1">
            {globalConfig.navigation.items.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.href}
                  href={localePath(lang, item.href)}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-[0.08em] transition-colors ${
                    isActive ? 'bg-white/15 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {navLabel[item.id]}
                </Link>
              );
            })}
            <div className="px-2 sm:hidden">
              <ThemeToggle />
            </div>
            <Link
              href={localePath(lang, '/#contact')}
              onClick={() => setIsMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-full border-2 border-white bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#14532d] shadow-[0_3px_0_0_#0a2914]"
            >
              {t.header.contactBtn}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
