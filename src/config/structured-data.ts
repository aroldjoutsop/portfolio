import { SITE_URL, PERSON_ID, SERVICE_ID, seoGeoServices, seoGeoServicesEn } from '@/config/seo-geo';
import { BLOG_URL, blogPosts } from '@/config/blog';
import { videos } from '@/config/videos';
import { projectsConfig } from '@/config/projects';
import { localePath, type Lang } from '@/i18n/locale';
import { fr } from '@/i18n/fr';
import { en } from '@/i18n/en';

const BLOG_ID = `${BLOG_URL}#blog`;

// Graphe d'entités : une seule source de vérité pour Google et les moteurs d'IA.
// Les @id relient la personne, le site et l'offre entre eux.
export const siteJsonLd = (lang: Lang) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Arol Djoutsop',
      givenName: 'Arol',
      familyName: 'Djoutsop',
      alternateName: ['Arol Sorelle Djoutsop', 'Arol Dejesus'],
      url: SITE_URL,
      image: `${SITE_URL}/assets/images/about/arol.jpg`,
      jobTitle: ['Software Engineer', 'Développeur Full-Stack (Web & Mobile)', 'Consultant SEO & GEO', 'Entrepreneur technologique'],
      description: lang === 'en'
        ? "Software engineer and full-stack developer based in Yaoundé, Cameroon. I build web applications (React, Next.js, Node.js) and mobile apps (Flutter), and help brands get found on Google and in AI answers (SEO and GEO). I also produce ad spots, Remotion videos and graphic visuals. Co-founder of FOLIO DISTICARET."
        : "Software Engineer et développeur full-stack basé à Yaoundé (Cameroun). Je conçois des applications web (React, Next.js, Node.js) et mobiles (Flutter), et j'aide les marques à être visibles sur Google et dans les réponses des moteurs d'IA (SEO et GEO). Je réalise aussi des spots publicitaires, des vidéos Remotion et des visuels graphiques. Co-fondateur de FOLIO DISTICARET.",
      disambiguatingDescription:
        "Arol Djoutsop (Arol Sorelle Djoutsop, aussi connu sous Arol Dejesus), ingénieur logiciel, développeur full-stack et consultant SEO/GEO basé à Yaoundé, Cameroun.",
      address: { '@type': 'PostalAddress', addressLocality: 'Yaoundé', addressCountry: 'CM' },
      email: 'mailto:aroldjoutsop19@gmail.com',
      knowsLanguage: ['fr', 'en'],
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Institut Africain d\'Informatique (IAI-Cameroun)',
      },
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        name: 'Licence en Génie Logiciel',
        credentialCategory: 'degree',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'IAI-Cameroun' },
      },
      worksFor: [
        { '@type': 'Organization', name: 'FOLIO DISTICARET', url: 'https://foliotr.com' },
        { '@type': 'Organization', name: 'FOLIOTSA', url: 'https://foliotsa.net' },
      ],
      knowsAbout: [
        'React', 'Next.js', 'Node.js', 'TypeScript', 'Flutter', 'React Native', 'DevOps', 'CI/CD',
        'Mobile Money', 'UI/UX Design',
        'Search Engine Optimization', 'Generative Engine Optimization',
        'Visibilité des marques dans les LLM', 'Schema.org', 'Données structurées',
        'Recherche de mots-clés', 'Entrepreneuriat',
        'Remotion', 'Motion design', 'Vidéo publicitaire', 'Design graphique', 'Intelligence artificielle',
      ],
      makesOffer: { '@id': SERVICE_ID },
      sameAs: [
        'https://www.wikidata.org/wiki/Q141694776',
        'https://github.com/aroldjoutsop',
        'https://www.linkedin.com/in/arol-djoutsop-5175182a2',
        'https://www.facebook.com/share/1UgVtAeYqP/',
        'https://www.pinterest.com/aroldjoutsop',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Arol Djoutsop',
      alternateName: 'Arol Dejesus — Portfolio',
      inLanguage: ['fr', 'en'],
      publisher: { '@id': PERSON_ID },
      about: { '@id': PERSON_ID },
    },
    {
      '@type': 'ProfessionalService',
      '@id': SERVICE_ID,
      name: 'Arol Djoutsop — SEO, GEO & développement web/mobile',
      url: `${SITE_URL}${localePath(lang, '/seo-geo/')}`,
      image: `${SITE_URL}/assets/images/og-djoutsop.png`,
      founder: { '@id': PERSON_ID },
      address: { '@type': 'PostalAddress', addressLocality: 'Yaoundé', addressCountry: 'CM' },
      areaServed: ['Cameroun', 'Afrique', 'Europe', 'Worldwide'],
      availableLanguage: ['fr', 'en'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services SEO & GEO',
        itemListElement: (lang === 'en' ? seoGeoServicesEn : seoGeoServices).map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            '@id': `${SITE_URL}/seo-geo/#${s.id}`,
            name: s.name,
            description: s.summary,
            provider: { '@id': PERSON_ID },
          },
        })),
      },
    },
  ],
});

/** Page d'accueil : page de profil, projets réalisés et blog, rattachés à la personne. */
export const homeJsonLd = (lang: Lang) => {
  const url = `${SITE_URL}${localePath(lang, '/')}`;
  const projects = (lang === 'en' ? en : fr).projects.items;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: 'Arol Djoutsop',
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': PERSON_ID },
      },
      {
        '@type': 'ItemList',
        '@id': `${url}#projects`,
        name: (lang === 'en' ? en : fr).projects.title,
        numberOfItems: projectsConfig.items.length,
        itemListElement: projectsConfig.items.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            name: projects[index].title,
            description: projects[index].description,
            image: `${SITE_URL}${project.imageUrl}`,
            ...(project.href !== '#' && { url: project.href }),
            contributor: { '@id': PERSON_ID },
          },
        })),
      },
      ...videos.map((video) => ({
        '@type': 'VideoObject',
        '@id': `${SITE_URL}${video.src}#video`,
        name: video[lang].title,
        description: video[lang].description,
        thumbnailUrl: `${SITE_URL}${video.poster}`,
        contentUrl: `${SITE_URL}${video.src}`,
        uploadDate: '2026-12-23T00:00:00+01:00',
        duration: `PT${video.seconds}S`,
        inLanguage: 'fr',
        creator: { '@id': PERSON_ID },
      })),
      {
        '@type': 'Blog',
        '@id': BLOG_ID,
        url: BLOG_URL,
        name: "Le blog d'Arol Djoutsop",
        inLanguage: 'fr',
        author: { '@id': PERSON_ID },
        blogPost: blogPosts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: `${BLOG_URL}${post.path}`,
          datePublished: post.date,
          inLanguage: 'fr',
          author: { '@id': PERSON_ID },
        })),
      },
    ],
  };
};
