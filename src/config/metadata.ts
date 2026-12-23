import type { Metadata } from 'next';
import { SITE_URL } from '@/config/seo-geo';
import { localePath, type Lang } from '@/i18n/locale';

const OG_IMAGE = '/assets/images/og-djoutsop.png';

/** Commun à toutes les pages ; chaque page complète avec pageMetadata(). */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Arol Djoutsop', template: '%s | Arol Djoutsop' },
  authors: [{ name: 'Arol Djoutsop', url: SITE_URL }],
  creator: 'Arol Djoutsop',
  publisher: 'Arol Djoutsop',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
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

/** Titre, description, canonical, hreflang et aperçus sociaux d'une page traduite. */
export function pageMetadata(lang: Lang, path: string, title: string, description: string): Metadata {
  const url = localePath(lang, path);
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: { fr: path, en: localePath('en', path), 'x-default': path },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: 'Arol Djoutsop',
      title,
      description,
      locale: lang === 'en' ? 'en_US' : 'fr_FR',
      alternateLocale: lang === 'en' ? 'fr_FR' : 'en_US',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE] },
  };
}
