export const projectsConfig = {
  title: "Mes projets",
  description:
    "Une sélection de projets sur lesquels j'ai travaillé — du système de vote en ligne à la plateforme e-learning, en passant par des applications mobiles e-commerce et des projets institutionnels. Chaque projet reflète ma façon de concevoir des produits fiables et agréables à utiliser.",
  backButton: "Retour à l'accueil",
  noProjects: "Aucun projet pour le moment.",
  items: [
    {
      title: "Postora — SaaS social media",
      description:
        "SaaS de gestion des réseaux sociaux pour community & social managers : publication multi-réseaux (Instagram, TikTok, LinkedIn, X…), analytics, recommandations IA et stratégies de croissance.",
      href: "#",
      imageUrl: "/assets/images/projects/postora.webp"
    },
    {
      title: "AD Guardrails — Plugin Claude Code",
      description:
        "Plugin open source pour Claude Code que j'ai conçu : il applique automatiquement des règles de sécurité, d'architecture et de performance à chaque session, avec un audit avant chaque git push.",
      href: "https://github.com/aroldjoutsop/ad-guardrails",
      imageUrl: "/assets/images/projects/ad-guardrails.webp"
    },
    {
      title: "Cinezeph — Streaming",
      description:
        "Plateforme de streaming de films et séries : catalogue par catégories, bandes-annonces, reprise de la lecture, liste personnelle et direct.",
      href: "https://cinezeph.vercel.app/",
      imageUrl: "/assets/images/projects/cinezeph-home.webp",
      gallery: ["/assets/images/projects/cinezeph-detail.webp"]
    },
    {
      title: "RE.CONNECT2027 — Événement",
      description:
        "Site de l'événement RE.CONNECT2027 organisé par NKWEL SARL : 4 jours d'ateliers, de rencontres B2B et de networking à Yaoundé (24–27 février 2027).",
      href: "https://reconnect2027.com/",
      imageUrl: "/assets/images/projects/reconnect2027.webp"
    },
    {
      title: "MUA-TUM — Livraison de colis",
      description:
        "Site de MUA-TUM, service de livraison de colis en ville : deux applications, une pour les clients et une pour les livreurs professionnels.",
      href: "https://mua-tum.com/",
      imageUrl: "/assets/images/projects/mua-tum.webp"
    },
    {
      title: "VotezPCO — Vote en ligne",
      description:
        "Système de vote en ligne transparent et sécurisé pour les élections du PCO, réalisé avec le comité d'étudiants de l'Université Alassane Ouattara (Côte d'Ivoire).",
      href: "https://votezpco.foliotsa.net/",
      imageUrl: "/assets/images/projects/votezpco.webp"
    },
    {
      title: "Bal UAO — Vote en ligne",
      description:
        "Plateforme de vote pour l'élection du Roi & de la Reine du Bal de l'Université Alassane Ouattara : paiement Mobile Money, vote sécurisé et résultats en direct.",
      href: "https://vote-uao.netlify.app/",
      imageUrl: "/assets/images/projects/bal-uao.webp"
    },
    {
      title: "Folio E-School",
      description:
        "Plateforme de cours de langues (anglais, français, allemand, turc) avec des experts natifs — apps iOS/Android et version web, en architecture microservices.",
      href: "https://github.com/aroldjoutsop/E-SCHOOL-V2-LANGINGPAGE",
      imageUrl: "/assets/images/projects/folio-eschool-web.webp",
      gallery: ["/assets/images/projects/eschool-mobile.webp"]
    },
    {
      title: "NKWEL — E-commerce",
      description:
        "Application mobile e-commerce (Flutter) pour faire ses provisions du marché sans se déplacer : établissements, catégories, paiement sécurisé et livraison.",
      href: "https://play.google.com/store/apps/details?id=com.nkwelbusiness.nkwel&hl=fr",
      imageUrl: "/assets/images/projects/nkwel-mobile-screens.webp",
      gallery: ["/assets/images/projects/nkwel.webp"],
      stores: {
        appStore: "https://apps.apple.com/cm/app/nkwel/id6754893419",
        playStore: "https://play.google.com/store/apps/details?id=com.nkwelbusiness.nkwel&hl=fr",
      }
    },
    {
      title: "NKWEL — Web",
      description:
        "Version web de NKWEL : place de marché en ligne pour faire ses provisions sans se déplacer, avec paiement sécurisé et livraison.",
      href: "https://nkwel.com/",
      imageUrl: "/assets/images/projects/nkwel-home.webp",
      // Extra screenshot shown as a small inset on the card.
      gallery: ["/assets/images/projects/nkwel-web.webp"]
    },
    {
      title: "Saah Auto — App auto",
      description:
        "Application mobile (Flutter) de vente de voitures pour le concessionnaire Saah (Groupe Dema Residence, Yaoundé) : annonces, recherche et mise en relation.",
      href: "#",
      imageUrl: "/assets/images/projects/saah-auto-admin.webp",
      gallery: ["/assets/images/projects/saah-auto-mobile.webp"]
    },
    {
      title: "NH Guide — Aide humanitaire",
      description:
        "Plateforme d'aide humanitaire et sociale (hébergement d'urgence, accès au logement, cours d'accompagnement), menée en collaboration avec le gouvernement américain.",
      href: "https://app.nhguide.org/",
      imageUrl: "/assets/images/projects/nhguide.webp"
    },
    {
      title: "Sayes Performance",
      description:
        "Plateforme de gestion pour une salle de sport dédiée à l'entraînement de sportifs professionnels (football, etc.), en collaboration avec des partenaires turcs.",
      href: "https://www.sayesperformance.se/en",
      imageUrl: "/assets/images/projects/sayes.webp"
    },
    {
      title: "Foliotsa — Travel & Education",
      description:
        "Site de l'agence Folio Travel & Education Services, qui accompagne les étudiants africains pour leurs études à l'étranger.",
      href: "https://foliotsa.net/",
      imageUrl: "/assets/images/projects/foliotsa-travel.webp"
    },
    {
      title: "Folio Disticaret Limited",
      description:
        "Site vitrine d'une entreprise du secteur agricole (matériel et tracteurs).",
      href: "#",
      imageUrl: "/assets/images/projects/folio-disticaret.webp"
    },
    {
      title: "Sapéa — Maquette",
      description:
        "Maquette d'une place de marché de vêtements d'occasion : recherche et catalogue par rayon, style et prix, boutiques, panier, espace vendeur et version application.",
      href: "https://aroldjoutsop.github.io/sapea-maquette/",
      imageUrl: "/assets/images/projects/sapea.webp"
    },
    {
      title: "Nuralya Conciergerie — Maquette",
      description:
        "Maquette du site d'une conciergerie privée à Marrakech : tables, villas, chauffeurs, bien-être et escapades, avec un carnet pour composer son séjour.",
      href: "https://aroldjoutsop.github.io/nuralya-maquette/",
      imageUrl: "/assets/images/projects/nuralya.webp"
    },
    {
      title: "The ARCHV Project — Maquette",
      description:
        "Maquette de boutique de mode (sacs, souliers, vêtements) : collections par marques, panier et mise en scène éditoriale.",
      href: "https://aroldjoutsop.github.io/archv-maquette/",
      imageUrl: "/assets/images/projects/archv.webp"
    },
    {
      title: "Centre Médical Sainte Bernadette — Maquette",
      description:
        "Maquette du site d'un centre médical de Yaoundé ouvert 24h/24 : services, prise de rendez-vous, visite virtuelle 3D et soins à domicile.",
      href: "https://aroldjoutsop.github.io/sainte-bernadette-maquette/",
      imageUrl: "/assets/images/projects/sainte-bernadette.webp"
    }
  ]
} as const;
