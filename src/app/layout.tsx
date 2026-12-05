import './globals.css'
import type { Metadata } from 'next'
import { Inter, Manrope } from "next/font/google";
import ThemeProvider from '@/components/ThemeProvider'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import ScrollProgress from '@/components/ScrollProgress'
import { LanguageProvider } from '@/i18n/LanguageContext'
import WhatsAppButton from '@/components/WhatsAppButton'

const inter = Inter({ subsets: ["latin"] });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-display" });

const SITE_URL = 'https://aroldjoutsop.tech';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Arol Djoutsop — Software Engineer & Développeur Full-Stack (Web & Mobile)',
    template: '%s | Arol Djoutsop',
  },
  description:
    "Arol Djoutsop (aussi connu sous Arol Dejesus) — Software Engineer, développeur full-stack web & mobile (React, Node.js, Flutter, DevOps) et entrepreneur technologique, co-fondateur de FOLIO DISTICARET. Portfolio, projets et contact.",
  keywords: [
    'Arol Djoutsop',
    'Arol Dejesus',
    'Arol Sorelle Djoutsop',
    'Software Engineer',
    'ingénieur logiciel',
    'développeur full-stack',
    'développeur web',
    'développeur mobile',
    'React',
    'Node.js',
    'Flutter',
    'DevOps',
    'entrepreneur technologique',
    'FOLIO DISTICARET',
    'référencement SEO',
    'référencement web',
    'visibilité en ligne',
    'Cameroun',
    'portfolio',
  ],
  authors: [{ name: 'Arol Djoutsop', url: SITE_URL }],
  creator: 'Arol Djoutsop',
  publisher: 'Arol Djoutsop',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Arol Djoutsop',
    title: 'Arol Djoutsop — Software Engineer & Développeur Full-Stack',
    description:
      "Software Engineer et développeur full-stack web & mobile (React, Node.js, Flutter). Découvre mes projets et contacte-moi.",
    locale: 'fr_FR',
    images: [{ url: '/assets/images/og.png', width: 1200, height: 630, alt: 'Arol Djoutsop — Développeur Full-Stack' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arol Djoutsop — Software Engineer & Full-Stack Developer',
    description:
      "Software Engineer & développeur full-stack web & mobile (React, Node.js, Flutter).",
    images: ['/assets/images/og.png'],
  },
  icons: {
    icon: '/assets/images/favicon.png',
    shortcut: '/assets/images/favicon.png',
    apple: '/assets/images/favicon.png',
  },
  verification: {
    google: ['MRtmgXOSvObc60CS3Q5r50DGSBdEIucd4n3cvP6QXP0', 'SEtfwPRbNV2XC7iSpiIL8VnFEOIhhVIRoeqfafy13_k'],
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Arol Djoutsop',
  alternateName: ['Arol Sorelle Djoutsop', 'Arol Dejesus'],
  url: SITE_URL,
  image: `${SITE_URL}/assets/images/about/arol.jpg`,
  jobTitle: ['Software Engineer', 'Développeur Full-Stack (Web & Mobile)', 'Entrepreneur technologique'],
  description:
    "Software Engineer et développeur full-stack, je conçois des applications web et mobiles de bout en bout. Côté web je travaille surtout avec React, Next.js et Node.js ; sur mobile, avec Flutter. J'attache autant d'importance à l'expérience utilisateur qu'à ce qui tourne en coulisses : déploiement cloud et VPS, intégration et livraison continues (CI/CD), et automatisation des tâches répétitives. Mon objectif est toujours le même : livrer un produit solide, maintenable et réellement utile, de la première ligne de code jusqu'à la mise en production. Entrepreneur technologique, co-fondateur de FOLIO DISTICARET.",
  disambiguatingDescription:
    "Arol Djoutsop (Arol Sorelle Djoutsop, aussi connu sous Arol Dejesus), développeur full-stack et entrepreneur technologique basé au Cameroun.",
  address: { '@type': 'PostalAddress', addressCountry: 'CM' },
  email: 'mailto:aroldjoutsop19@gmail.com',
  worksFor: [
    { '@type': 'Organization', name: 'FOLIO DISTICARET', url: 'https://foliotr.com' },
    { '@type': 'Organization', name: 'FOLIOTSA', url: 'https://foliotsa.net' },
  ],
  knowsAbout: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Flutter', 'DevOps', 'CI/CD', 'Référencement SEO', 'Entrepreneuriat'],
  sameAs: [
    'https://www.wikidata.org/wiki/Q141694776',
    'https://github.com/aroldjoutsop',
    'https://www.linkedin.com/in/arol-djoutsop-5175182a2',
    'https://www.facebook.com/share/1UgVtAeYqP/',
    'https://www.pinterest.com/aroldjoutsop',
    'https://foliotr.com',
    'https://foliotsa.net',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.className} ${manrope.variable}`}>
        {/* Splash screen: pure CSS so it paints instantly and fades out without JS */}
        <div
          aria-hidden="true"
          className="splash fixed inset-0 z-[100] flex items-center justify-center bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,#2b8c4c_0%,#1f7a3d_40%,#14532d_100%)]"
        >
          <div className="splash-logo flex flex-col items-center px-6 text-center font-display">
            <span className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">Arol Djoutsop</span>
            <span className="mt-3 text-xs font-medium uppercase tracking-[0.3em] text-white/70 sm:text-sm">Dejesus</span>
          </div>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <LanguageProvider>
            <ScrollProgress />
            <Analytics />
            <SpeedInsights />
            <div className="relative h-screen">
              <div className="relative z-10 flex flex-col h-full">
                {children}
                <WhatsAppButton />
              </div>
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
} 