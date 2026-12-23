export type Lang = 'fr' | 'en';

/** Pages traduites : /x/ en français, /en/x/ en anglais. Les autres pages n'existent qu'en français. */
const translatedPaths = ['/', '/seo-geo/'];

/** Préfixe un lien interne ("/", "/#contact", "/seo-geo/") selon la langue. */
export const localePath = (lang: Lang, href: string) => (lang === 'en' ? `/en${href}` : href);

/** Adresse de la page courante dans l'autre langue, ou l'accueil si elle n'est pas traduite. */
export function switchLocalePath(pathname: string, target: Lang) {
  const base = `${pathname.replace(/^\/en(?=\/|$)/, '').replace(/\/+$/, '')}/`;
  return localePath(target, translatedPaths.includes(base) ? base : '/');
}
