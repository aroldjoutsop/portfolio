// Blog personnel d'Arol Djoutsop (site séparé). Les articles sont rédigés en français.
export const BLOG_URL = 'https://aroldjoutsop.github.io/site-arol-djoutsop/';

export const blogPosts = [
  {
    path: 'etude-de-cas-nkwel/',
    date: '2026-12-15',
    title: 'Étude de cas : NKWEL, faire son marché depuis son téléphone',
    fr: { topic: 'Étude de cas', description: "Une application Flutter et un site pour commander au marché, payer en ligne et se faire livrer : les choix qui comptent." },
    en: { topic: 'Case study', description: 'A Flutter app and a website to order from the market, pay online and get delivered: the choices that matter.' },
  },
  {
    path: 'etude-de-cas-vote-en-ligne-mobile-money/',
    date: '2026-12-15',
    title: 'Étude de cas : organiser une élection en ligne avec paiement Mobile Money',
    fr: { topic: 'Étude de cas', description: "Deux plateformes de vote réalisées pour l'Université Alassane Ouattara : les élections PCO et l'élection du roi et de la reine du bal." },
    en: { topic: 'Case study', description: 'Two voting platforms built for Alassane Ouattara University: the PCO elections and the ball king and queen election.' },
  },
  {
    path: 'integrer-orange-money-et-mtn-momo/',
    date: '2026-12-15',
    title: 'Intégrer Orange Money et MTN MoMo dans votre application : comment ça marche',
    fr: { topic: 'Mobile Money', description: "Le parcours d'un paiement Mobile Money au Cameroun, étape par étape." },
    en: { topic: 'Mobile Money', description: 'How a Mobile Money payment works in Cameroon, step by step.' },
  },
  {
    path: 'etre-cite-par-chatgpt-et-perplexity/',
    date: '2026-12-15',
    title: 'Être cité par ChatGPT et Perplexity : le GEO expliqué simplement',
    fr: { topic: 'SEO & GEO', description: 'De plus en plus de clients interrogent une IA plutôt que Google. Comment faire en sorte que ces assistants parlent de vous.' },
    en: { topic: 'SEO & GEO', description: 'More and more customers ask an AI instead of Google. How to get these assistants to talk about you.' },
  },
  {
    path: 'ce-qui-fait-varier-le-prix-dun-site-web/',
    date: '2026-12-15',
    title: "Ce qui fait vraiment varier le prix d'un site web",
    fr: { topic: 'Sites web', description: 'Deux devis pour « un site » peuvent aller du simple au décuple : les cinq facteurs qui font la différence.' },
    en: { topic: 'Websites', description: 'Two quotes for "a website" can differ tenfold: the five factors that make the difference.' },
  },
  {
    path: 'utiliser-chatgpt-au-travail-sans-exposer-vos-donnees/',
    date: '2026-12-15',
    title: 'Utiliser ChatGPT au travail sans exposer vos données',
    fr: { topic: 'IA & sécurité', description: "Quelques règles simples pour profiter des outils d'IA sans risque pour votre entreprise." },
    en: { topic: 'AI & security', description: 'A few simple rules to benefit from AI tools without putting your company at risk.' },
  },
] as const;
