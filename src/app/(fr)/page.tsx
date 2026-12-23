import HomePage from '@/components/HomePage';
import { pageMetadata } from '@/config/metadata';
import { homeJsonLd } from '@/config/structured-data';

export const metadata = pageMetadata(
  'fr',
  '/',
  'Arol Djoutsop — Développeur web & mobile à Yaoundé',
  'Arol Djoutsop, ingénieur logiciel à Yaoundé (Cameroun) : sites et applications React, Next.js et Flutter, SEO et GEO. Projets, services et contact.'
);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd('fr')) }} />
      <HomePage />
    </>
  );
}
