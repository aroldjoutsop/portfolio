import HomePage from '@/components/HomePage';
import { pageMetadata } from '@/config/metadata';
import { homeJsonLd } from '@/config/structured-data';

export const metadata = pageMetadata(
  'en',
  '/',
  'Arol Djoutsop — Web & Mobile Developer in Cameroon',
  'Arol Djoutsop, software engineer in Yaoundé, Cameroon: React, Next.js and Flutter websites and apps, plus SEO and GEO. Projects, services and contact.'
);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd('en')) }} />
      <HomePage />
    </>
  );
}
