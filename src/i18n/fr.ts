// Dictionnaire FRANÇAIS — tout le texte traduisible du site.
// (Les données neutres — images, liens, email, tél, chiffres, techs — restent dans src/config.)

export const fr = {
  code: "fr",
  nav: {
    home: "Accueil",
    services: "Services",
    projects: "Projets",
    articles: "Articles",
    about: "À propos",
    contact: "Contact",
  },
  header: {
    contactBtn: "Me contacter",
  },
  trust: {
    label: "Entreprises & organisations avec lesquelles j'ai travaillé ou collaboré",
  },
  testimonials: {
    title: "Ce qu'ils en disent",
    description: "Retours de clients et partenaires avec qui j'ai travaillé.",
  },
  hero: {
    photoAlt: "Portrait d'Arol Djoutsop, ingénieur logiciel à Yaoundé",
    locationBadge: "Cameroun · Web, mobile et cloud",
    intro: "Arol Sorelle DJOUTSOP (Arol Dejesus) — ingénieur logiciel et développeur full-stack au Cameroun",
    iAm: "Je suis",
    taglineBefore: "Des",
    taglineHighlight: "produits",
    taglineAfter: "qui durent.",
    taglineSub: "Du concept à la mise en production.",
    chipCloud: "Cloud & CI/CD",
    chipAI: "IA appliquée",
    description: [
      "Ingénieur logiciel et développeur full-stack, je conçois des applications web et mobiles pensées pour durer — rapides, robustes et simples à prendre en main.",
      "J'accompagne startups, PME et porteurs de projet de la première maquette jusqu'à la mise en production : React et Node.js côté web, Flutter sur mobile, et une automatisation soignée (CI/CD, cloud & VPS) pour livrer vite et sans mauvaise surprise. Ouvert au télétravail et aux missions freelance.",
      "Je fais aussi du SEO et du GEO (Generative Engine Optimization) : je rends les marques visibles sur Google et dans les réponses des moteurs d'IA comme ChatGPT, Gemini, Perplexity et Claude.",
    ],
    btnAbout: "À propos",
    btnPosts: "Voir les articles",
  },
  stats: {
    labels: ["Années d'exp.", "Projets livrés", "Clients satisfaits", "Technologies"],
  },
  toolbox: {
    title: "Boîte à outils",
    description:
      "Les technologies et outils que j'utilise pour concevoir, développer et déployer des produits web et mobiles. Ma boîte à outils évolue avec chaque projet.",
    groups: ["Frontend & mobile", "Back-end & données", "DevOps & infrastructure", "Design, IA & prototypage"],
  },
  skills: {
    badge: "Compétences",
    title: "Ce que je sais faire",
    groups: [
      { title: "Développement web", items: ["Applications web avec React et Next.js", "API et back-end Node.js", "Applications SaaS et e-commerce", "Temps réel (WebSocket)", "Responsive design"] },
      { title: "Développement mobile", items: ["Applications iOS & Android avec Flutter", "State management", "Paiement Mobile Money", "Notifications push", "Publication sur les stores"] },
      { title: "Architecture logicielle", items: ["REST API", "Microservices et monolithe modulaire", "Clean Architecture", "Authentification (JWT / OAuth)", "Paiement en ligne"] },
      { title: "Cloud & DevOps", items: ["Intégration et livraison continues (CI/CD)", "Conteneurisation avec Docker", "Serveurs Linux et VPS", "Déploiement cloud", "Automatisation et workflows"] },
      { title: "SEO, GEO & performance", items: ["Référencement naturel (SEO)", "GEO : visibilité dans les moteurs d'IA (LLM)", "Données structurées (Schema.org)", "Optimisation des Core Web Vitals", "Tableaux de bord & analytics"] },
      { title: "Design, motion & IA", items: ["UI/UX design", "Motion design", "Conception et réalisation d'affiches", "Vidéos animées en code avec Remotion", "IA au quotidien : recherche, code et débogage", "Intégration d'IA (API)"] },
    ],
  },
  visuals: {
    badge: "Créations",
    title: "Mes créations visuelles",
    description: "Spots publicitaires, vidéos animées et affiches que j'ai réalisés, notamment pour NKWEL, MUA-TUM et l'événement RE.CONNECT 2027.",
    videosTitle: "Spots et vidéos",
    postersTitle: "Affiches et visuels",
  },
  services: {
    title: "Ce que je peux faire pour vous",
    description:
      "De l'idée à la mise en ligne, je prends en charge tout le cycle de votre produit. Voici comment je peux vous aider concrètement.",
    items: [
      {
        title: "Développement Web",
        description:
          "Sites et applications web modernes, rapides et sécurisés — du site vitrine à la plateforme SaaS sur mesure.",
        points: ["React & Next.js", "API & back-end Node.js", "E-commerce & SaaS"],
      },
      {
        title: "Développement Mobile",
        description:
          "Applications iOS & Android performantes à partir d'une seule base de code, pensées pour vos utilisateurs.",
        points: ["Flutter (iOS & Android)", "Paiement Mobile Money", "Publication sur les stores"],
      },
      {
        title: "SEO & GEO (visibilité IA)",
        description:
          "Je rends votre marque visible sur Google et citée dans les réponses des moteurs d'IA (ChatGPT, Gemini, Perplexity) : audit, contenu, données structurées et suivi.",
        points: ["Audit SEO technique & éditorial", "GEO : présence dans les LLM", "Schema.org & suivi des performances"],
      },
      {
        title: "Déploiement & Maintenance",
        description:
          "Mise en production fiable et suivi dans la durée : votre produit reste stable, rapide et à jour.",
        points: ["Cloud & VPS", "CI/CD & automatisation", "Suivi & support"],
      },
      {
        title: "Vidéo & création visuelle",
        description:
          "Des images qui font connaître votre marque : spots publicitaires, vidéos animées et visuels prêts à publier.",
        points: ["Spots publicitaires", "Vidéos animées avec Remotion", "Affiches & visuels pour les réseaux"],
      },
    ],
    ctaText: "Un projet en tête ?",
    ctaButton: "Parlons-en",
    geoLink: "Découvrir mon offre SEO & GEO",
  },
  process: {
    badge: "Méthode",
    note: "Premier échange gratuit et sans engagement, réponse sous 24h — et des points réguliers pendant tout le projet.",
    aiNote: "Les outils d'IA font partie de mon quotidien : recherche, code, débogage et exploration de solutions. Je relis leurs suggestions, je teste les résultats et je reste responsable de chaque décision.",
    title: "Ma façon de travailler",
    description:
      "Un processus simple et transparent, du premier échange à la mise en ligne — vous savez toujours où en est votre projet.",
    steps: [
      { title: "Échange & cadrage", description: "On discute de votre besoin, vos objectifs et vos contraintes. Gratuit et sans engagement." },
      { title: "Devis clair", description: "Vous recevez un devis détaillé : périmètre, délais et budget. Aucune surprise en cours de route." },
      { title: "Développement", description: "Je code et je vous tiens informé régulièrement : vous voyez votre projet avancer étape par étape." },
      { title: "Livraison & suivi", description: "Mise en production, prise en main de l'outil et support. Votre projet reste entre de bonnes mains." },
    ],
  },
  faq: {
    title: "Questions fréquentes",
    description: "Tout ce que vous voulez savoir avant de me contacter.",
    items: [
      { q: "Qui est Arol Djoutsop ?", a: "Arol Djoutsop (Arol Sorelle Djoutsop, aussi connu sous le nom Arol Dejesus) est un ingénieur logiciel et développeur full-stack web et mobile basé à Yaoundé, au Cameroun. Diplômé en génie logiciel de l'IAI-Cameroun, co-fondateur de FOLIO DISTICARET, il a travaillé sur NKWEL, Saah Auto, Folio E-School et des plateformes de vote en ligne pour l'Université Alassane Ouattara. Entrepreneur tech et consultant SEO & GEO, il réalise aussi des spots publicitaires, des vidéos animées avec Remotion et des visuels graphiques, et utilise l'IA au quotidien." },
      { q: "Combien coûte un projet ?", a: "Chaque projet est unique. Après un premier échange gratuit, je vous envoie un devis clair et détaillé, adapté à votre budget et à vos objectifs." },
      { q: "En combien de temps livrez-vous ?", a: "Un site vitrine prend généralement de quelques jours à deux semaines ; une application sur mesure, quelques semaines. Je vous donne un délai précis dès le devis." },
      { q: "Travaillez-vous à distance ?", a: "Oui, je travaille en télétravail avec des clients partout dans le monde. Les échanges se font par visio, WhatsApp ou email, selon votre préférence." },
      { q: "À qui appartient le code ?", a: "À vous, entièrement. Le code source vous est livré et vous en êtes propriétaire à 100 %." },
      { q: "Assurez-vous la maintenance ?", a: "Oui. Après la livraison, je reste disponible pour les mises à jour, les corrections et les évolutions de votre produit." },
      { q: "Comment démarrer ?", a: "Écrivez-moi via le formulaire ou WhatsApp. Je réponds sous 24h et on planifie un premier échange gratuit." },
    ],
  },
  finalCta: {
    title: "Prêt à donner vie à votre projet ?",
    description:
      "Discutons de votre idée dès aujourd'hui. Premier échange gratuit, réponse sous 24h — et vous repartez avec une vision claire des prochaines étapes.",
    primaryBtn: "Démarrer mon projet",
    whatsappBtn: "Discuter sur WhatsApp",
    guarantees: ["Devis gratuit", "Réponse sous 24h", "Code source livré", "Sans engagement"],
  },
  projects: {
    showAll: "Voir tous les projets",
    title: "Mes projets",
    description:
      "Une sélection de projets sur lesquels j'ai travaillé — du système de vote en ligne à la plateforme e-learning, en passant par des applications mobiles e-commerce et des projets institutionnels.",
    items: [
      { title: "Postora — SaaS social media", description: "SaaS de gestion des réseaux sociaux pour community & social managers : publication multi-réseaux (Instagram, TikTok, LinkedIn, X…), analytics, recommandations IA et stratégies de croissance." },
      { title: "AD Guardrails — Plugin Claude Code", description: "Plugin open source pour Claude Code que j'ai conçu : il applique automatiquement des règles de sécurité, d'architecture et de performance à chaque session, avec un audit avant chaque git push." },
      { title: "Cinezeph — Streaming", description: "Plateforme de streaming de films et séries, en cours de développement : catalogue par catégories, bandes-annonces en lecture automatique, reprise de la lecture, liste personnelle et chaînes en direct." },
      { title: "RE.CONNECT2027 — Événement", description: "Site de l'événement RE.CONNECT2027 organisé par NKWEL SARL : 4 jours d'ateliers, de rencontres B2B et de networking au Jardin du Musée National de Yaoundé (24–27 février 2027), avec programme, intervenants et inscription." },
      { title: "MUA-TUM — Livraison de colis", description: "Site de MUA-TUM, service de livraison de colis en ville qui relie clients, commerçants et livreurs : deux applications, une pour les clients et une pour les livreurs professionnels." },
      { title: "VotezPCO — Vote en ligne", description: "Système de vote en ligne transparent et sécurisé pour les élections du PCO, réalisé avec le comité d'étudiants de l'Université Alassane Ouattara (Côte d'Ivoire)." },
      { title: "Bal UAO — Vote en ligne", description: "Plateforme de vote pour l'élection du Roi & de la Reine du Bal de l'Université Alassane Ouattara : paiement Mobile Money, vote sécurisé et résultats en direct." },
      { title: "Folio E-School", description: "Plateforme de cours de langues (anglais, français, allemand, turc) avec des experts natifs — apps iOS/Android et version web, en architecture microservices." },
      { title: "NKWEL — E-commerce", description: "Application mobile e-commerce (Flutter) pour faire ses provisions du marché sans se déplacer : établissements, catégories, paiement sécurisé et livraison." },
      { title: "NKWEL — Web", description: "Version web de NKWEL, le lien direct avec vos partenaires locaux : passer une commande, faire ses courses au marché (NKWEL Market), réserver un service, inscrire ses enfants à l'école ou se faire livrer par moto-taxi — avec paiement sécurisé." },
      { title: "Saah Auto — App auto", description: "Application mobile (Flutter) de vente de voitures pour le concessionnaire Saah (Groupe Dema Residence, Yaoundé) : annonces, recherche et mise en relation — plus une console d'administration web sécurisée (double authentification) pour la modération, les certifications, les paiements et les analytics." },
      { title: "NH Guide — Aide humanitaire", description: "Plateforme d'aide humanitaire et sociale (hébergement d'urgence, accès au logement, cours d'accompagnement), menée en collaboration avec le gouvernement américain." },
      { title: "Sayes Performance", description: "Plateforme de gestion pour une salle de sport dédiée à l'entraînement de sportifs professionnels (football, etc.), en collaboration avec des partenaires turcs." },
      { title: "Foliotsa — Travel & Education", description: "Site de l'agence Folio Travel & Education Services, qui accompagne les étudiants africains pour leurs études à l'étranger." },
      { title: "Folio Disticaret Limited", description: "Site vitrine d'une entreprise du secteur agricole (matériel et tracteurs)." },
      { title: "Sapéa — Maquette", description: "Maquette d'une place de marché de vêtements d'occasion : recherche et catalogue par rayon, style et prix, boutiques, panier, espace vendeur et version application." },
      { title: "Nuralya Conciergerie — Maquette", description: "Maquette du site d'une conciergerie privée à Marrakech : tables, villas, chauffeurs, bien-être et escapades, avec un carnet pour composer son séjour." },
      { title: "The ARCHV Project — Maquette", description: "Maquette de boutique de mode (sacs, souliers, vêtements et accessoires) : collections par marques, panier et mise en scène éditoriale animée." },
      { title: "Centre Médical Sainte Bernadette — Maquette", description: "Maquette du site d'un centre médical de Yaoundé ouvert 24h/24 : services médicaux, prise de rendez-vous, visite virtuelle 3D, conseils santé et soins à domicile." },
    ],
  },
  articles: {
    title: "Le blog d'Arol Djoutsop",
    description: "Je tiens un blog sur les sites, les applications, le Mobile Money, le SEO et l'IA : des articles concrets, sans jargon.",
    allPosts: "Tous les articles du blog",
    readsTitle: "Mes lectures",
    disclaimer:
      "Des ressources externes que je recommande ; elles ne sont pas rédigées par moi.",
    readMore: "Lire l'article",
    items: [
      { topic: "React", title: "React Stack Patterns (2026)", description: "Les patterns et l'architecture React modernes : Server Components, mémoïsation, rendu concurrent et bonnes pratiques d'état." },
      { topic: "Flutter", title: "Architecturer une application Flutter", description: "Le guide officiel : architecture en couches, pattern MVVM, séparation UI / logique / données pour des apps maintenables." },
      { topic: "Performance", title: "Learn Performance", description: "Cours de référence de Google sur la performance web : Core Web Vitals, chargement, rendu et optimisation." },
      { topic: "Node.js", title: "Node.js Best Practices", description: "La référence communautaire (80+ bonnes pratiques) pour écrire du backend Node.js robuste, sécurisé et performant." },
      { topic: "Sécurité", title: "Sécurité web", description: "Le hub sécurité de MDN : HTTPS, CSP, CORS, authentification et protection contre les attaques courantes." },
      { topic: "DevOps", title: "The Twelve-Factor App", description: "La méthodologie de référence pour concevoir des applications SaaS modernes, portables et prêtes pour le cloud." },
    ],
  },
  about: {
    title: "À propos",
    headingLead: "Arol Djoutsop est",
    headingHighlight: "un bâtisseur de produits",
    // Segments : `b: true` = mis en gras.
    bio: [
      { t: "Côté projets institutionnels, j'ai développé le frontend et des applications mobiles pour le " },
      { t: "Ministère des Finances du Cameroun (MINFI)", b: true },
      { t: " et l'" },
      { t: "Agence Française de Développement", b: true },
      { t: ". Je suis développeur full-stack chez " },
      { t: "Folio Travel & Education Services", b: true },
      { t: " et chez " },
      { t: "Conops", b: true },
      { t: ", développeur mobile pour " },
      { t: "Saah Auto", b: true },
      { t: ", et j'ai contribué à " },
      { t: "NH Guide", b: true },
      { t: ", une plateforme d'aide humanitaire menée avec le gouvernement américain." },
    ],
    productsLead: "En parallèle, je construis des produits comme",
    productsAnd: "et",
    productsTail: ", pour rendre le numérique vraiment utile au quotidien des gens et des entreprises.",
    description:
      "Software Engineer et développeur full-stack, je conçois des applications web et mobiles de bout en bout. Côté web je travaille surtout avec React, Next.js et Node.js ; sur mobile, avec Flutter. J'attache autant d'importance à l'expérience utilisateur qu'à ce qui tourne en coulisses : déploiement sur cloud et VPS, intégration et livraison continues (CI/CD), et automatisation des tâches répétitives. Mon objectif est toujours le même : livrer un produit solide, maintenable et réellement utile, de la première ligne de code jusqu'à la mise en production.",
    experienceTitle: "Parcours",
    experience: [
      { period: "2025 - aujourd'hui", role: "Développeur mobile (Flutter)", company: "Saah Auto · Groupe Dema Residence", description: "Application mobile de vente de voitures pour le concessionnaire Saah (Yaoundé) : annonces, recherche de véhicules et mise en relation." },
      { period: "2025 - 2026", role: "Développeur full-stack — orienté frontend", company: "Conops", description: "Conception et développement d'applications web, avec un focus sur le frontend et l'expérience utilisateur." },
      { period: "2025 - 2026", role: "Développeur frontend & mobile — projets gouvernementaux", company: "Ministère des Finances du Cameroun (MINFI) · AFD", description: "Développement du frontend de projets du MINFI (dont Remondata) et d'applications mobiles (projet MINFI et AFD PAGFI), pour le Ministère des Finances camerounais et l'Agence Française de Développement." },
      { period: "2024 - 2026", role: "Développeur full-stack", company: "Folio Travel & Education Services", description: "De l'analyse et la conception jusqu'à la réalisation et au déploiement : plateforme e-learning (E-School), système de vote en ligne (VotezPCO) et applications web & mobiles." },
      { period: "2024 - 2026", role: "Développeur full-stack", company: "Folio E-School · Partenaires allemands", description: "Plateforme e-learning de cours de langues (anglais, français, allemand, turc) avec des experts natifs, développée en collaboration avec des partenaires allemands — apps iOS/Android et version web, architecture microservices." },
      { period: "2024 - 2025", role: "Développeur — projet gouvernemental", company: "NH Guide · Gouvernement américain", description: "Plateforme d'aide humanitaire (hébergement d'urgence, accès au logement, accompagnement), en collaboration avec le gouvernement américain." },
    ],
    connectTitle: "Restons en contact",
    // Le mot « email » est remplacé par un lien dans le composant.
    connectDescription: "Une idée de projet, une mission freelance ou juste envie d'échanger ? Écris-moi un email, je réponds rapidement.",
    connectEmailText: "email",
    skillsLabel: "Compétences",
  },
  contact: {
    title: "Me contacter",
    description:
      "Une idée de projet, une mission freelance ou simplement une question ? Écris-moi, je réponds rapidement.",
    location: "Cameroun",
    form: {
      nameLabel: "Nom",
      namePlaceholder: "Ton nom",
      emailLabel: "Email",
      emailPlaceholder: "toi@exemple.com",
      subjectLabel: "Sujet",
      subjectPlaceholder: "Objet de ton message",
      messageLabel: "Message",
      messagePlaceholder: "Parle-moi de ton projet…",
      submit: "Envoyer le message",
      sending: "Envoi…",
      success: "Merci ! Ton message a bien été envoyé.",
      mailtoNote: "Ton application mail va s'ouvrir avec le message pré-rempli.",
      error: "Oups, une erreur est survenue. Réessaie ou écris-moi directement par email.",
    },
  },
  whatsapp: {
    label: "Me contacter sur WhatsApp",
    message: "Bonjour Arol, j'ai vu votre portfolio et j'aimerais échanger avec vous.",
    projectMessage: "Bonjour Arol, j'ai un projet et j'aimerais démarrer avec vous.",
  },
  footer: {
    copyright: "© 2026 Arol Djoutsop. Tous droits réservés.",
    signatureLabel: "Signature",
    headlinePre: "Je transforme des idées en applications",
    headlineGreen: "web & mobiles",
    headlineOrange: "solides",
    headlinePost: "et durables.",
    subtitle:
      "Développeur full-stack, j'aime les interfaces nettes, les architectures simples et les produits qui restent fiables longtemps après la mise en production.",
    contactLabel: "Contact",
    tags: ["Web & Mobile", "Fiable & maintenable", "Remote & Freelance"],
    explorerLabel: "Explorer",
    followLabel: "Suivre",
    builtWith: "Conçu avec Next.js & Tailwind CSS",
  },
};

export type Dictionary = typeof fr;
