export const siteConfig = {
  // IDENTITÉ
  name: "L'Atelier de l'Homme",
  shortName: "L'Atelier de l'Homme",
  tagline: "Barbier, Tattoo & Concept Store à Pontivy",
  slogan: "Plus qu'un barber shop, une vraie expérience masculine",
  founder: "Anaïs Carroaille",
  since: "2025",
  opening: "22 juillet 2025",
  inauguration: "6 septembre 2025",
  
  // HERO
  hero: {
    title: "L'Atelier de l'Homme",
    subtitle: "Barbier • Tattoo • Soins • Lifestyle",
    description: "Le premier concept store 100% masculin de Pontivy. Barber shop, tatouage, soins esthétiques et boutique lifestyle dans un espace moderne et chaleureux. Sans pression, ni jugement.",
    badges: [
      "Barber Shop",
      "Tatouage",
      "Soins Visage",
      "Boutique Lifestyle"
    ]
  },

  // ADRESSE & CONTACT
  address: {
    street: "63 rue Albert de Mun",
    city: "Pontivy",
    postalCode: "56300",
    region: "Bretagne",
    department: "Morbihan",
    zone: "Zone commerciale",
    parking: "En face d'Intermarché • Parking gratuit",
    coordinates: {
      lat: 48.0663,
      lng: -2.9658
    }
  },

  contact: {
    phone: "02 59 16 35 20",
    planity: "https://www.planity.com/latelier-de-lhomme-56300-pontivy",
    instagram: "@latelierdelhomme_pontivy",
    email: "", // À confirmer
    facebook: ""
  },

  // HORAIRES
  hours: {
    schedule: [
      { day: "Lundi", hours: "Fermé", closed: true },
      { day: "Mardi", hours: "9h30 - 19h", closed: false },
      { day: "Mercredi", hours: "9h30 - 19h", closed: false },
      { day: "Jeudi", hours: "9h30 - 19h", closed: false },
      { day: "Vendredi", hours: "9h30 - 19h", closed: false },
      { day: "Samedi", hours: "9h - 18h", closed: false },
      { day: "Dimanche", hours: "Fermé", closed: true }
    ],
    note: "Avec ou sans rendez-vous",
    bookingRecommended: true
  },

  // ANAÏS CARROAILLE
  founder: {
    name: "Anaïs Carroaille",
    age: 34,
    role: "Fondatrice & Gérante",
    vision: "Créer un lieu où les hommes se sentent bien, sans pression, ni jugement",
    background: "Ancienne gérante d'une boutique de prêt-à-porter pour hommes à Nantes",
    philosophy: "Ce n'est pas un service à la chaîne. Ici, chaque client est accueilli, écouté, chouchouté.",
    story: "Cela faisait plusieurs années que l'idée me trottait dans la tête. Pontivy est une ville centrale, jeune, avec encore peu d'offres pour les hommes. J'ai senti qu'il y avait une place à prendre."
  },

  // LE CONCEPT
  concept: {
    title: "Un concept store unique",
    subtitle: "4 espaces en 1 pour une expérience complète",
    description: "Plus qu'un simple barber shop, L'Atelier de l'Homme est un lieu de vie entièrement pensé pour les hommes. Un espace où soin, style et lifestyle se rencontrent.",
    mission: "Combler un manque et briser les carcans : offrir aux hommes un lieu où prendre soin d'eux sans se soucier des regards extérieurs.",
    spaces: [
      {
        icon: "✂️",
        title: "Barber Shop",
        description: "Le cœur battant du lieu",
        color: "from-slate-600 to-gray-700"
      },
      {
        icon: "🎨",
        title: "Espace Tatouage",
        description: "Créations personnalisées",
        color: "from-orange-600 to-red-700"
      },
      {
        icon: "✨",
        title: "Soins Esthétiques",
        description: "Visage, épilation, barbe",
        color: "from-emerald-600 to-teal-700"
      },
      {
        icon: "👔",
        title: "Concept Store",
        description: "Vêtements, accessoires, soins",
        color: "from-amber-600 to-orange-700"
      }
    ]
  },

  // SERVICES DÉTAILLÉS
  services: {
    barber: {
      title: "Barber Shop",
      subtitle: "Coupe, barbe, coloration",
      prestations: [
        { name: "Coupe + Coiffage", price: "23€", duration: "30min", note: "Shampooing offert" },
        { name: "Coupe -21 ans", price: "20€", duration: "30min" },
        { name: "Coupe -12 ans", price: "15€", duration: "30min" },
        { name: "Barbe classique", price: "15€", duration: "15min", note: "Taille et traçage tondeuse" },
        { name: "Barbe à l'ancienne", price: "27€", duration: "30min", note: "Rasoir, serviette chaude, soin" },
        { name: "Coupe + Barbe classique", price: "35€", duration: "45min" },
        { name: "Coupe + Barbe à l'ancienne", price: "45€", duration: "1h" },
        { name: "Coloration barbe", price: "15€", duration: "30min" },
        { name: "Rasage tête complète", price: "15€", duration: "15min" },
        { name: "Coupe transformation", price: "45€", duration: "1h" }
      ],
      techniques: [
        "Décoloration (35€+)",
        "Mèches (sur devis)",
        "Couleur (25€)",
        "Permanente bouclés (65€+)",
        "Dessin (5€+)"
      ],
      fidelity: {
        title: "Programme fidélité",
        description: "Tarifs préférentiels sous 15 jours",
        offers: [
          "Coupe entretien : 20€",
          "Coupe + Barbe entretien : 30€"
        ]
      }
    },
    tattoo: {
      title: "Tatouage",
      subtitle: "Créations personnalisées sur devis",
      artist: "theworkinkclass",
      booking: "Prise de RDV par téléphone au 02 59 16 35 20",
      description: "Espace tatouage avec un artiste talentueux pour vos projets personnalisés."
    },
    soins: {
      title: "Soins Esthétiques",
      subtitle: "Visage & épilation",
      prestations: [
        { name: "Soin complet du visage", price: "27€", duration: "30min", note: "Nettoyage, serviette chaude, gommage, masque, crème" },
        { name: "Épilation sourcils", price: "15€", duration: "15min", note: "Cire + pince" },
        { name: "Épilation zones", price: "8€", duration: "15min", note: "Pommettes, oreilles, nez" }
      ]
    },
    boutique: {
      title: "Concept Store",
      subtitle: "Mode & lifestyle masculin",
      products: [
        {
          category: "Vêtements",
          items: ["T-shirts", "Pulls", "Sweats", "Pantalons"]
        },
        {
          category: "Accessoires",
          items: ["Bijoux", "Lunettes de soleil", "Sacs", "Cuir", "Argent", "Pierre"]
        },
        {
          category: "Soins DEPOT®",
          items: ["Produits professionnels haute gamme", "Gamme complète entretien masculin"]
        },
        {
          category: "Lifestyle",
          items: ["Bombes d'énergie", "Coffrets cadeaux", "Idées cadeaux"]
        }
      ],
      brand: {
        name: "DEPOT®",
        description: "Marque de référence professionnelle italienne pour l'entretien masculin"
      }
    }
  },

  // L'AMBIANCE
  atmosphere: {
    title: "L'ambiance",
    subtitle: "Un espace moderne et chaleureux",
    description: "Chaque détail a été pensé pour votre confort. Loin des salons classiques, vivez une vraie expérience où soin, style et esprit lifestyle se rencontrent.",
    features: [
      {
        icon: "🏛️",
        title: "Espace moderne",
        description: "Design contemporain et épuré"
      },
      {
        icon: "🛋️",
        title: "Ambiance cosy",
        description: "Chaleureux et accueillant"
      },
      {
        icon: "🤝",
        title: "Sans jugement",
        description: "Un lieu où se sentir à l'aise"
      },
      {
        icon: "☕",
        title: "Pour flâner",
        description: "Discutez, détendez-vous"
      },
      {
        icon: "🎮",
        title: "Espace kids",
        description: "Console et jouets pour patienter"
      },
      {
        icon: "🅿️",
        title: "Parking gratuit",
        description: "Stationnement devant la boutique"
      }
    ],
    team: {
      title: "L'équipe",
      members: ["Marine", "Calvin", "Nolann"],
      description: "Une équipe passionnée et à votre écoute"
    }
  },

  // POURQUOI NOUS
  whyUs: {
    title: "Pourquoi L'Atelier de l'Homme ?",
    reasons: [
      {
        icon: "🎯",
        title: "Concept unique",
        description: "Le 1er concept store 100% masculin de Pontivy"
      },
      {
        icon: "✂️",
        title: "4 en 1",
        description: "Barber, tattoo, soins et boutique lifestyle"
      },
      {
        icon: "💎",
        title: "Produits DEPOT®",
        description: "Gamme professionnelle haute gamme"
      },
      {
        icon: "👥",
        title: "Équipe passionnée",
        description: "Accueil chaleureux, écoute, expertise"
      },
      {
        icon: "🏆",
        title: "5/5 sur 95 avis",
        description: "Excellence reconnue par nos clients"
      },
      {
        icon: "🅿️",
        title: "Parking gratuit",
        description: "Zone commerciale, face Intermarché"
      }
    ]
  },

  // CLIENTÈLE
  clientele: {
    title: "Pour qui ?",
    subtitle: "Tous les hommes, tous les âges",
    description: "De 7 à 77 ans, tous les styles, tous les milieux. Beaucoup d'hommes nous disent qu'ils attendaient un lieu comme ça.",
    women: {
      title: "Les femmes aussi !",
      description: "Pas mal de femmes viennent acheter des soins ou des coffrets pour leur conjoint, leur père ou un ami."
    }
  },

  // PONTIVY
  city: {
    title: "Pontivy",
    subtitle: "Ville centrale et dynamique du Centre Bretagne",
    description: "Pontivy est une ville centrale, jeune et dynamique. Avec L'Atelier de l'Homme, nous comblons un manque dans l'offre masculine de la ville.",
    quote: "Pontivy est une ville centrale, jeune, mais avec encore peu d'offres pour les hommes. J'ai senti qu'il y avait une place à prendre.",
    population: "~15 000 habitants"
  },

  // SUCCÈS
  success: {
    title: "Un succès immédiat",
    opening: "Ouvert le 22 juillet 2025",
    inauguration: "Inauguré le 6 septembre 2025",
    firstWeeks: "Après une première semaine timide, les trois semaines suivantes ont été incroyables.",
    clientele: "Une large clientèle d'hommes de tous âges et de tous milieux",
    reviews: {
      planity: "5/5 sur 95 avis",
      google: "5/5 sur 8 avis"
    }
  },

  // FAQ
  faq: {
    title: "Questions fréquentes",
    questions: [
      {
        question: "Faut-il prendre rendez-vous ?",
        answer: "Nous accueillons avec ou sans rendez-vous. Toutefois, pour garantir votre créneau et éviter l'attente, nous vous recommandons de réserver sur Planity ou par téléphone au 02 59 16 35 20."
      },
      {
        question: "Quels sont les horaires d'ouverture ?",
        answer: "Nous sommes ouverts du mardi au vendredi de 9h30 à 19h, et le samedi de 9h à 18h. Fermé lundi et dimanche."
      },
      {
        question: "Qu'est-ce qu'un concept store masculin ?",
        answer: "C'est un lieu 4 en 1 : barber shop, espace tatouage, soins esthétiques (visage, épilation) et boutique lifestyle (vêtements, accessoires, produits de soins). Tout pour l'homme au même endroit."
      },
      {
        question: "Proposez-vous des soins esthétiques pour hommes ?",
        answer: "Oui ! Nous proposons des soins complets du visage (nettoyage, gommage, masque hydratant), de l'épilation (sourcils, zones visage), et des soins de barbe. Un lieu sans jugement où prendre soin de soi."
      },
      {
        question: "Quels produits vendez-vous en boutique ?",
        answer: "Nous proposons une sélection rigoureuse de vêtements, accessoires (bijoux, lunettes, sacs), et les produits professionnels DEPOT®, marque de référence italienne pour l'entretien masculin."
      },
      {
        question: "Comment prendre RDV pour un tatouage ?",
        answer: "Les rendez-vous tatouage avec theworkinkclass se prennent uniquement par téléphone au 02 59 16 35 20. Les tarifs sont sur devis selon votre projet."
      },
      {
        question: "Y a-t-il un parking ?",
        answer: "Oui ! Nous sommes en zone commerciale, en face d'Intermarché. Stationnement gratuit juste devant la boutique."
      },
      {
        question: "Mon fils peut-il venir avec moi ?",
        answer: "Absolument ! Nous avons une console de jeux et des jouets pour que les enfants patientent confortablement pendant votre prestation."
      }
    ]
  },

  // RÉSEAUX SOCIAUX
  social: {
    instagram: {
      handle: "@latelierdelhomme_pontivy",
      url: "https://www.instagram.com/latelierdelhomme_pontivy/"
    }
  },

  // SEO
  seo: {
    title: "L'Atelier de l'Homme - Barber Shop, Tattoo & Concept Store Masculin à Pontivy (56)",
    description: "Concept store 100% masculin à Pontivy : barber shop, tatouage, soins visage, boutique lifestyle. Produits DEPOT®. 5/5 sur 95 avis. Parking gratuit. ☎ 02 59 16 35 20",
    keywords: [
      "barber shop Pontivy",
      "barbier Pontivy",
      "L'Atelier de l'Homme",
      "concept store homme Pontivy",
      "tatouage Pontivy",
      "soins homme Pontivy",
      "Anaïs Carroaille",
      "coiffeur homme 56300",
      "DEPOT Pontivy",
      "boutique homme Pontivy",
      "zone commerciale Pontivy"
    ]
  },

  // THÈME
  theme: {
    primary: "slate", // Masculin moderne
    secondary: "orange", // Énergie lifestyle
    accent: "amber", // Chaleur
    contrast: "emerald" // Fraîcheur
  }
};