export const siteConfig = {
  // IDENTITÉ
  name: "Laurent Coiffure",
  shortName: "Laurent Coiffure",
  tagline: "Coiffeur barbier pour hommes à Pontivy",
  slogan: "35 ans d'expérience au service de votre style",
  owner: "Laurent Edy",
  since: "2026",
  experienceYears: 35,
  previousSalon: "Le Sans rendez-vous",
  
  // HERO
  hero: {
    title: "Laurent Coiffure",
    subtitle: "Coiffeur barbier homme • Sur rendez-vous",
    description: "Après 35 ans d'expérience, Laurent Edy vous accueille dans son nouveau salon exclusivement masculin. Coupe, barbe, rasage traditionnel dans une ambiance cosy et chaleureuse.",
    badges: [
      "35 ans d'expérience",
      "Sur rendez-vous",
      "Cadre chaleureux"
    ]
  },

  // ADRESSE & CONTACT
  address: {
    street: "19 rue de Rivoli",
    city: "Pontivy",
    postalCode: "56300",
    region: "Bretagne",
    department: "Morbihan",
    coordinates: {
      lat: 48.0663,
      lng: -2.9658
    }
  },

  contact: {
    phone: "06 09 05 83 58",
    planity: "https://www.planity.com/laurent-coiffure-homme-56300-pontivy",
    email: "", // À confirmer
    facebook: "",
    instagram: ""
  },

  // HORAIRES
  hours: {
    schedule: [
      { day: "Lundi", hours: "Fermé", closed: true },
      { day: "Mardi", hours: "9h - 12h • 14h - 19h", closed: false },
      { day: "Mercredi", hours: "9h - 12h • 14h - 19h", closed: false },
      { day: "Jeudi", hours: "9h - 12h • 14h - 19h", closed: false },
      { day: "Vendredi", hours: "9h - 12h • 14h - 19h", closed: false },
      { day: "Samedi", hours: "Fermé", closed: true },
      { day: "Dimanche", hours: "Fermé", closed: true }
    ],
    note: "Sur rendez-vous uniquement",
    bookingRequired: true
  },

  // LAURENT EDY
  owner: {
    name: "Laurent Edy",
    role: "Coiffeur barbier",
    experience: "35 ans d'expérience",
    history: "34 ans au Sans rendez-vous",
    diplomas: "Diplômé coiffeur avec formation rasage traditionnel",
    philosophy: "Après 35 ans de métier, je continue de coiffer à Pontivy, mais dans un cadre différent qui me permet de mieux gérer mon temps."
  },

  // HISTOIRE
  story: {
    title: "Une nouvelle aventure",
    subtitle: "Continuité et évolution d'une passion",
    paragraphs: [
      "Après trente-cinq ans de métier, Laurent Edy continue de coiffer à Pontivy, mais dans un cadre différent.",
      "Créateur du salon Le Sans rendez-vous (fondé par sa mère il y a 51 ans), Laurent a géré cet établissement pendant 34 ans, en faisant une véritable institution pontivyenne.",
      "Début 2026, Laurent a vendu Le Sans rendez-vous à Jean-Michel, son employé depuis quinze ans, pour ouvrir juste à côté Laurent Coiffure, un salon exclusivement masculin.",
      "Ce nouveau chapitre permet à Laurent de travailler sur rendez-vous et de mieux gérer son temps, tout en continuant à exercer sa passion avec le même professionnalisme."
    ],
    legacy: {
      title: "Le Sans rendez-vous",
      text: "Une institution pontivyenne depuis 51 ans, désormais reprise par Jean-Michel au 17 bis rue de Rivoli.",
      years: "1975-2026 (famille Edy)"
    }
  },

  // SERVICES
  services: {
    title: "Mes prestations",
    subtitle: "Coiffure et barbier pour hommes",
    description: "Un coiffeur pour hommes est forcément barbier. Quand j'ai passé mon diplôme, on apprenait aussi le rasage traditionnel.",
    categories: [
      {
        title: "Coupe homme",
        icon: "✂️",
        color: "from-slate-600 to-gray-700",
        items: [
          "Coupe classique",
          "Coupe moderne",
          "Dégradé",
          "Coupe aux ciseaux",
          "Coupe à la tondeuse",
          "Coupe au rasoir"
        ]
      },
      {
        title: "Barbe & Rasage",
        icon: "🪒",
        color: "from-amber-600 to-orange-700",
        items: [
          "Taille de barbe",
          "Rasage traditionnel",
          "Contours précis",
          "Soins de barbe",
          "Conseils d'entretien"
        ]
      },
      {
        title: "Prestations complémentaires",
        icon: "⭐",
        color: "from-emerald-600 to-teal-700",
        items: [
          "Coupe + barbe",
          "Shampooing",
          "Soins capillaires",
          "Conseils personnalisés"
        ]
      }
    ],
    note: "La mode des barber shops est arrivée plus tard, des États-Unis. Mais ici, c'est le savoir-faire traditionnel français."
  },

  // L'AMBIANCE
  atmosphere: {
    title: "L'ambiance du salon",
    subtitle: "Cadre cosy et chaleureux",
    description: "Laurent Coiffure, c'est un espace pensé pour le bien-être des hommes dans une ambiance décontractée.",
    features: [
      {
        icon: "🪵",
        title: "Déco bois",
        description: "Matériaux nobles et chaleureux"
      },
      {
        icon: "🔩",
        title: "Touches métal",
        description: "Esprit atelier authentique"
      },
      {
        icon: "🛋️",
        title: "Ambiance cosy",
        description: "Confort et détente assurés"
      },
      {
        icon: "🤝",
        title: "Accueil chaleureux",
        description: "Écoute et professionnalisme"
      },
      {
        icon: "👤",
        title: "Service personnalisé",
        description: "Laurent vous reçoit seul, à votre rythme"
      },
      {
        icon: "⏰",
        title: "Sur rendez-vous",
        description: "Pas d'attente, du temps pour vous"
      }
    ]
  },

  // POURQUOI LAURENT COIFFURE
  whyUs: {
    title: "Pourquoi choisir Laurent Coiffure ?",
    reasons: [
      {
        icon: "⭐",
        title: "35 ans d'expérience",
        description: "Un savoir-faire éprouvé et reconnu à Pontivy"
      },
      {
        icon: "👔",
        title: "Exclusif hommes",
        description: "Salon spécialisé dans la coiffure masculine"
      },
      {
        icon: "🪒",
        title: "Coiffeur & barbier",
        description: "Maîtrise du rasage traditionnel"
      },
      {
        icon: "📅",
        title: "Sur rendez-vous",
        description: "Service personnalisé sans attente"
      },
      {
        icon: "🏠",
        title: "Cadre chaleureux",
        description: "Déco bois et métal, ambiance cosy"
      },
      {
        icon: "📍",
        title: "Cœur de Pontivy",
        description: "Rue de Rivoli, centre-ville"
      }
    ]
  },

  // DIFFÉRENCE AVEC LE SANS RDV
  transition: {
    title: "Une nouvelle façon de travailler",
    subtitle: "Du sans rendez-vous au sur rendez-vous",
    before: {
      title: "Le Sans rendez-vous",
      description: "34 ans d'accueil en flux continu",
      address: "17 bis rue de Rivoli",
      status: "Repris par Jean-Michel"
    },
    after: {
      title: "Laurent Coiffure",
      description: "Un salon sur rendez-vous pour mieux gérer mon temps",
      address: "19 rue de Rivoli (juste à côté)",
      status: "Ouvert début 2026"
    },
    quote: "Je voulais mieux gérer mon temps désormais, tout en continuant à exercer ma passion."
  },

  // PONTIVY
  city: {
    title: "Pontivy",
    subtitle: "Ville d'Art et d'Histoire en Centre Bretagne",
    description: "Pontivy est une ville de ~15 000 habitants située au cœur de la Bretagne. Riche de son double héritage médiéval (Château des Rohan) et impérial (Napoléonville), elle bénéficie du label Pays d'Art et d'Histoire.",
    population: "~14 640 habitants",
    heritage: [
      "Château des Rohan (XVe siècle)",
      "Quartier médiéval avec maisons à colombages",
      "Napoléonville - quartier impérial",
      "Canal de Nantes à Brest",
      "Label Pays d'Art et d'Histoire"
    ],
    proximity: [
      "Vannes : 48 km",
      "Lorient : 46 km",
      "Saint-Brieuc : 51 km",
      "Loudéac : 20 km"
    ]
  },

  // FAQ
  faq: {
    title: "Questions fréquentes",
    questions: [
      {
        question: "Faut-il prendre rendez-vous ?",
        answer: "Oui, Laurent Coiffure fonctionne exclusivement sur rendez-vous. Vous pouvez réserver par téléphone au 06 09 05 83 58 ou en ligne sur Planity."
      },
      {
        question: "Quels sont les horaires d'ouverture ?",
        answer: "Le salon est ouvert du mardi au vendredi, de 9h à 12h et de 14h à 19h. Fermé lundi, samedi et dimanche."
      },
      {
        question: "Quels services proposez-vous ?",
        answer: "Je propose toutes les prestations de coiffure pour hommes : coupes classiques et modernes, dégradés, ainsi que les services de barbier (taille de barbe, rasage traditionnel, contours)."
      },
      {
        question: "Quelle est la différence avec Le Sans rendez-vous ?",
        answer: "Le Sans rendez-vous (au 17 bis rue de Rivoli) a été repris par Jean-Michel et continue de fonctionner sans rendez-vous. Laurent Coiffure (au 19) est mon nouveau salon où je travaille seul, sur rendez-vous, pour offrir un service plus personnalisé."
      },
      {
        question: "Le salon est-il réservé aux hommes ?",
        answer: "Oui, Laurent Coiffure est un salon exclusivement masculin, spécialisé dans la coiffure et le barbier pour hommes."
      },
      {
        question: "Combien de temps dure une prestation ?",
        answer: "Comptez environ 30 à 45 minutes pour une coupe, et 15 à 30 minutes pour une barbe, selon la prestation."
      },
      {
        question: "Acceptez-vous les paiements par carte ?",
        answer: "Oui, tous les moyens de paiement sont acceptés : CB, espèces, chèques."
      }
    ]
  },

  // SEO
  seo: {
    title: "Laurent Coiffure - Coiffeur barbier homme à Pontivy (56) • Laurent Edy",
    description: "35 ans d'expérience. Coupe homme, barbe, rasage traditionnel sur rendez-vous. Cadre cosy bois & métal. Rue de Rivoli, Pontivy. ☎ 06 09 05 83 58",
    keywords: [
      "coiffeur homme Pontivy",
      "barbier Pontivy",
      "Laurent Coiffure",
      "Laurent Edy",
      "coiffeur Morbihan",
      "rasage traditionnel 56300",
      "barber Pontivy",
      "coiffeur sur rendez-vous",
      "salon homme Pontivy",
      "taille barbe Pontivy"
    ]
  },

  // THÈME
  theme: {
    primary: "slate", // Gris anthracite masculin
    secondary: "amber", // Or chaleureux
    accent: "emerald", // Vert élégant
    warm: "orange" // Cuivré bois/métal
  }
};