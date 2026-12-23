import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SeoGeoContent from '@/components/SeoGeoContent';
import { SITE_URL, PERSON_ID, SERVICE_ID, SEO_GEO_UPDATED, seoGeoFaq, seoGeoFaqEn, seoGeoPageText } from '@/config/seo-geo';
import { localePath, type Lang } from '@/i18n/locale';

const jsonLd = (lang: Lang) => {
  const txt = seoGeoPageText[lang];
  const url = `${SITE_URL}${localePath(lang, '/seo-geo/')}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: txt.h1,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': SERVICE_ID },
        author: { '@id': PERSON_ID },
        dateModified: SEO_GEO_UPDATED,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: txt.breadcrumbHome, item: `${SITE_URL}${localePath(lang, '/')}` },
          { '@type': 'ListItem', position: 2, name: txt.breadcrumbPage, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: (lang === 'en' ? seoGeoFaqEn : seoGeoFaq).map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
};

export default function SeoGeoPage({ lang }: { lang: Lang }) {
  return (
    <main className="relative min-h-screen flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }} />
      <Navbar />

      <SeoGeoContent />

      <Footer />
    </main>
  );
}
