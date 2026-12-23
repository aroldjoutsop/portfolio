import SeoGeoPage from '@/components/SeoGeoPage';
import { pageMetadata } from '@/config/metadata';

export const metadata = pageMetadata(
  'fr',
  '/seo-geo/',
  'Consultant SEO & GEO à Yaoundé | Arol Djoutsop',
  'Consultant SEO et GEO à Yaoundé : audit, contenus, données structurées et suivi de votre marque sur Google, ChatGPT, Gemini et Perplexity.'
);

export default function Page() {
  return <SeoGeoPage lang="fr" />;
}
