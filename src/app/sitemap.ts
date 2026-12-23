import type { MetadataRoute } from 'next';
import { projectsConfig } from '@/config/projects';
import { visuals } from '@/config/visuals';
import { SITE_URL, SEO_GEO_UPDATED } from '@/config/seo-geo';
import { localePath, type Lang } from '@/i18n/locale';

export const dynamic = 'force-static';

/** Date de la dernière vraie mise à jour du contenu de l'accueil : à changer avec le contenu. */
const HOME_UPDATED = '2026-12-23';

const homeImages = [
  '/assets/images/about/arol.jpg',
  '/assets/images/about/arol-hero.webp',
  ...projectsConfig.items.map((project) => project.imageUrl),
  ...visuals.map((visual) => visual.src),
].map((path) => `${SITE_URL}${path}`);

const pages = [
  { path: '/', lastModified: HOME_UPDATED, images: homeImages },
  { path: '/seo-geo/', lastModified: SEO_GEO_UPDATED, images: undefined },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, lastModified, images }) =>
    (['fr', 'en'] as Lang[]).map((lang) => ({
      url: `${SITE_URL}${localePath(lang, path)}`,
      lastModified,
      images,
      alternates: {
        languages: { fr: `${SITE_URL}${path}`, en: `${SITE_URL}${localePath('en', path)}`, 'x-default': `${SITE_URL}${path}` },
      },
    }))
  );
}
