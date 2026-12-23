import SeoGeoPage from '@/components/SeoGeoPage';
import { pageMetadata } from '@/config/metadata';

export const metadata = pageMetadata(
  'en',
  '/seo-geo/',
  'SEO & GEO Consultant in Cameroon | Arol Djoutsop',
  'SEO and GEO consultant in Yaoundé: audits, content, structured data and brand tracking across Google, ChatGPT, Gemini and Perplexity.'
);

export default function Page() {
  return <SeoGeoPage lang="en" />;
}
