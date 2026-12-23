// Vidéos réalisées par Arol Djoutsop. Une rangée = une ligne sur grand écran.
const DIR = '/assets/videos';

const video = (name: string, width: number, height: number, seconds: number, fr: readonly [string, string], en: readonly [string, string]) => ({
  src: `${DIR}/${name}.mp4`,
  poster: `${DIR}/${name}.webp`,
  width,
  height,
  seconds,
  fr: { title: fr[0], description: fr[1] },
  en: { title: en[0], description: en[1] },
});

export const videoRows = [
  [
    video('spot-nkwel-portee-de-main', 1280, 720, 39,
      ['NKWEL, tout est à portée de main', "Spot publicitaire de l'application NKWEL, animé avec Remotion."],
      ['NKWEL, everything within reach', 'Advertising spot for the NKWEL app, animated with Remotion.']),
    video('promo-nkwel-verticale', 540, 960, 80,
      ['NKWEL, tout ton quartier dans ta poche', 'Vidéo promotionnelle verticale avec voix off, pour les réseaux sociaux.'],
      ['NKWEL, your neighbourhood in your pocket', 'Vertical promo video with voice-over, for social media.']),
    video('spot-mua-tum', 720, 1280, 44,
      ['MUA-TUM, la livraison à prix fixe', 'Spot de lancement vertical du service de livraison MUA-TUM.'],
      ['MUA-TUM, fixed-price delivery', 'Vertical launch spot for the MUA-TUM delivery service.']),
  ],
  [
    video('spot-nkwel-marketplace', 1280, 720, 56,
      ['NKWEL, la marketplace numérique', 'Spot publicitaire de la marketplace NKWEL, animé avec Remotion.'],
      ['NKWEL, the digital marketplace', 'Advertising spot for the NKWEL marketplace, animated with Remotion.']),
    video('presentation-ad-guardrails', 1280, 720, 69,
      ['AD Guardrails, le plugin en une minute', 'Vidéo de présentation sous-titrée de mon plugin open source pour Claude Code, animée avec Remotion.'],
      ['AD Guardrails, the plugin in one minute', 'Subtitled video presenting my open-source Claude Code plugin, animated with Remotion (in French).']),
  ],
];

export const videos = videoRows.flat();
