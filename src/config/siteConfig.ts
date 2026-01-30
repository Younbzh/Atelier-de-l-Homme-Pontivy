export const siteConfig = {
  // Informations générales
  businessName: "Vente directe de viandes en Centre Bretagne",
  shortName: "Tachon - Tata Aude",
  tagline: "Circuit court • Élevage responsable • Viandes de qualité",
  description: "Vente directe de viandes en circuit court : porcs sur paille, bœufs charolais à l'herbe, volailles. Boucherie à Trévé + livraison à domicile dans le Centre Bretagne.",
  
  // Coordonnées
  contact: {
    phone: "06 50 70 25 35",
    email: "", // Pas d'email mentionné
    address: {
      boucherie: {
        street: "ZA de Bellevue",
        city: "Trévé",
        postalCode: "22600",
        region: "Bretagne",
        country: "France"
      },
      elevage: {
        lieuDit: "Lieu-dit Kerrouault",
        city: "Saint-Mayeux",
        postalCode: "22320"
      }
    }
  },

  // Réseaux sociaux
  social: {
    facebook: "Vente directe de viandes en Centre Bretagne",
    facebookUrl: "https://www.facebook.com/profile.php?id=100063558234567",
    instagram: "",
    linkedin: ""
  },

  // Horaires
  hours: {
    boucherie: "Mardi au vendredi : 9h - 12h30 et 14h - 18h • Samedi : 9h - 12h30",
    details: [
      { day: "Lundi", hours: "Fermé" },
      { day: "Mardi - Vendredi", hours: "9h - 12h30 • 14h - 18h" },
      { day: "Samedi", hours: "9h - 12h30" },
      { day: "Dimanche", hours: "Fermé" }
    ]
  },

  // Hero Section
  hero: {
    title: "Du producteur à votre assiette",
    subtitle: "Viandes de qualité en circuit court : élevées sur notre ferme à Saint-Mayeux, transformées par nos bouchers à Trévé, livrées chez vous.",
    cta: {
      primary: "Appeler pour commander",
      secondary: "Découvrir nos produits"
    },
    features: [
      "Porcs sur paille sans OGM",
      "Bœufs à l'herbe",
      "Livraison à domicile"
    ]
  },

  // Concept / Histoire
  concept: {
    title: "Notre histoire",
    subtitle: "De l'élevage familial à la vente directe",
    story: [
      "En 2009, nous reprenons la ferme porcine familiale à Saint-Mayeux. En 2012, nous ajoutons l'élevage bovin. Après un incendie en 2014, nous décidons de nous lancer dans la vente directe pour créer du lien avec nos clients.",
      "Depuis 2016, nous livrons nos colis de viande personnalisés partout dans le Centre Bretagne. En novembre 2022, nous ouvrons notre boucherie à Trévé avec une équipe de 4 bouchers professionnels.",
      "Aujourd'hui, Jean-Christophe s'occupe de l'élevage et Aude (surnommée 'Tata Aude') gère la partie commerciale et les livraisons."
    ],
    team: [
      {
        name: "Jean-Christophe Tachon",
        role: "Éleveur",
        description: "Responsable de l'élevage porcin et bovin à Saint-Mayeux"
      },
      {
        name: "Aude Carré (Tata Aude)",
        role: "Responsable commerciale",
        description: "Gestion de la boucherie, des commandes et des livraisons"
      },
      {
        name: "Équipe de bouchers",
        role: "4 professionnels qualifiés",
        description: "Découpe et transformation artisanale de nos viandes"
      }
    ]
  },

  // Notre élevage
  elevage: {
    title: "Notre élevage responsable",
    subtitle: "Des animaux élevés dans le respect et la transparence",
    practices: [
      {
        animal: "Porcs",
        method: "Sur paille",
        details: "Élevés sur paille, nourris avec les céréales de notre ferme (sans OGM). Nos cochons vivent en plein air et bénéficient d'un environnement sain et naturel."
      },
      {
        animal: "Bovins Charolais",
        method: "À l'herbe",
        details: "Nourris à l'herbe, complétée par des betteraves et de l'épeautre cultivés sur notre exploitation. Élevage extensif qui respecte le rythme naturel des animaux."
      },
      {
        animal: "Volailles",
        method: "Sur commande",
        details: "Poulets de chair élevés en plein air, disponibles sur commande pour garantir fraîcheur et qualité."
      }
    ],
    values: [
      "Alimentation 100% végétale sans OGM",
      "Élevage sur paille et en plein air",
      "Traçabilité totale de la ferme à l'assiette",
      "Respect du bien-être animal",
      "Circuit court : 0 intermédiaire"
    ]
  },

  // Produits avec tarifs
  products: {
    title: "Nos produits",
    subtitle: "Tarifs au kg • Composition libre de vos colis",
    
    porc: {
      category: "Porc",
      items: [
        { name: "Saucisse", price: "8€50/kg" },
        { name: "Brochettes", price: "15€/kg" },
        { name: "Saucisse chorizo", price: "10€50/kg" },
        { name: "Saucisse provençale", price: "10€50/kg" },
        { name: "Saucisse oignons", price: "10€50/kg" },
        { name: "Chair à saucisse", price: "7€50/kg" },
        { name: "Chair à provençale", price: "9€50/kg" },
        { name: "Chair à chorizo", price: "9€50/kg" },
        { name: "Côte de porc", price: "6€50/kg" },
        { name: "Rôti", price: "7€50/kg" },
        { name: "Filet mignon (selon dispo)", price: "13€/kg" },
        { name: "Jarret", price: "5€50/kg" },
        { name: "Tranche de lard", price: "7€50/kg" },
        { name: "Chipo", price: "11€50/kg" },
        { name: "Rillettes", price: "18€/kg" },
        { name: "Pâté de tête", price: "12€95/kg" },
        { name: "Pâté", price: "11€/kg" },
        { name: "Pâté de chair", price: "11€/kg" },
        { name: "Escalope", price: "9€/kg" },
        { name: "Palette (pièce 2kg env)", price: "6€/kg" },
        { name: "Sauté de porc", price: "7€/kg" },
        { name: "Rognon (selon dispo)", price: "3€/kg" },
        { name: "Pieds", price: "2€50/kg" },
        { name: "Ribs (selon dispo)", price: "6€/kg" },
        { name: "Tête", price: "3€/kg" },
        { name: "Rouelle", price: "6€/kg" },
        { name: "Foie", price: "3€50/kg" },
        { name: "Gorge", price: "3€50/kg" },
        { name: "Paupiettes de porc", price: "12€/kg" },
        { name: "Jambon nat à cuire", price: "6€/kg (env. 10kg)" }
      ]
    },

    boeuf: {
      category: "Bœuf Charolais",
      items: [
        { name: "Rosbeef", price: "19€/kg" },
        { name: "Beefsteak", price: "19€/kg" },
        { name: "Merguez", price: "11€50/kg" },
        { name: "Faux filet", price: "22€/kg" },
        { name: "Bourguignon", price: "11€/kg" },
        { name: "Pièce à fondue", price: "20€/kg" },
        { name: "Steack haché", price: "13€/kg" },
        { name: "Viande hachée", price: "13€/kg" },
        { name: "Côtes", price: "22€/kg" },
        { name: "Entrecôte", price: "23€/kg" },
        { name: "Plat de côtes", price: "6€/kg" },
        { name: "Filet", price: "35€/kg" },
        { name: "Bavette aloyau", price: "21€/kg" },
        { name: "Paleron", price: "12€/kg" },
        { name: "Poire", price: "20€/kg" },
        { name: "Onglet", price: "20€/kg" },
        { name: "Araignée", price: "20€/kg" },
        { name: "Surprise", price: "22€/kg" },
        { name: "Basse côtes", price: "13€/kg" },
        { name: "Jarret", price: "9€/kg" },
        { name: "Rumsteck", price: "22€/kg" },
        { name: "Foie", price: "8€/kg" },
        { name: "Rognons", price: "8€/kg" },
        { name: "Langue", price: "13€/kg" },
        { name: "Hampe", price: "20€/kg" },
        { name: "Tournedos", price: "25€/kg" },
        { name: "Hachis parmentier barquette 450gr", price: "6€50/barquette" }
      ]
    },

    volaille: {
      category: "Volailles (sur commande)",
      items: [
        { name: "Poulet de chair", price: "Sur commande" }
      ]
    },

    note: "Tous les prix peuvent varier selon disponibilités. Composition libre de votre colis : pas de poids imposé !"
  },

  // Comment ça marche
  howItWorks: {
    title: "Comment ça marche ?",
    subtitle: "2 façons de profiter de nos viandes de qualité",
    
    options: [
      {
        title: "À la boucherie",
        icon: "Store",
        steps: [
          "Venez nous rendre visite à Trévé",
          "Choisissez vos produits avec nos bouchers",
          "Repartez avec votre viande fraîche",
          "Paiement : CB, chèque ou espèces"
        ],
        info: "Pas besoin de réserver, sauf pour les grosses commandes"
      },
      {
        title: "Livraison à domicile",
        icon: "Truck",
        steps: [
          "Composez votre colis (poids libre)",
          "Commandez avant dimanche soir",
          "Recevez votre livraison le samedi suivant",
          "Paiement à la livraison : chèque ou espèces"
        ],
        info: "Frais de transport : 3€ à 4€ selon secteur"
      }
    ],

    livraison: {
      title: "Nos secteurs de livraison",
      description: "Livraisons le samedi dans tout le Centre Bretagne",
      secteurs: [
        "Loudéac et communes proches",
        "Pontivy et environs",
        "Mûr-de-Bretagne",
        "Rostrenen",
        "Merdrignac",
        "Saint-Mayeux",
        "La Chèze",
        "Plémet"
      ],
      note: "Calendrier des tournées disponible sur notre page Facebook"
    }
  },

  // Services
  services: {
    title: "Nos services",
    list: [
      {
        title: "Colis personnalisés",
        description: "Composez votre colis selon vos envies : pas de poids imposé, vous choisissez exactement ce que vous voulez.",
        icon: "Package"
      },
      {
        title: "Découpe professionnelle",
        description: "4 bouchers qualifiés assurent la découpe et la transformation de nos viandes dans les règles de l'art.",
        icon: "Award"
      },
      {
        title: "Conseil personnalisé",
        description: "Notre équipe vous conseille sur les morceaux, les cuissons et les quantités adaptées à vos besoins.",
        icon: "MessageCircle"
      },
      {
        title: "Commande flexible",
        description: "Par téléphone, sur Facebook ou directement en boucherie : commandez comme vous préférez !",
        icon: "Phone"
      }
    ]
  },

  // Témoignages
  testimonials: {
    title: "Ce que disent nos clients",
    subtitle: "Note moyenne : 4.6/5 sur 35 avis Google",
    rating: 4.6,
    totalReviews: 35,
    reviews: [
      {
        author: "Olivier A.",
        rating: 5,
        text: "Comment ne pas apprécier une boucherie où le personnel est à l'écoute et la viande au même prix, voir moins chère qu'en hypermarché. Une qualité au Top pour un personnel rodé.",
        date: "Septembre 2025"
      },
      {
        author: "Angélique U.",
        rating: 5,
        text: "Toujours de la très bonne viande et un accueil chaleureux",
        date: "Juillet 2025"
      },
      {
        author: "Brigitte O.",
        rating: 5,
        text: "Une viande excellente, des bouchers à l'écoute et de très bons conseils",
        date: "Février 2025"
      },
      {
        author: "Baptiste I.",
        rating: 5,
        text: "Viande de qualité, personnel super accueillant et toujours souriant. Toujours de bons conseils, je recommande",
        date: "Janvier 2025"
      },
      {
        author: "Muriel H.",
        rating: 5,
        text: "Commande faite pour Noël. Viande excellente, bouchers sympathiques, je recommande, n'hésitez pas !",
        date: "Décembre 2024"
      }
    ]
  },

  // FAQ
  faq: {
    title: "Questions fréquentes",
    questions: [
      {
        question: "Comment passer commande pour une livraison ?",
        answer: "Contactez-nous par téléphone au 06 50 70 25 35 ou via notre page Facebook 'Vente directe de viandes en Centre Bretagne'. Commandes à passer avant dimanche soir pour livraison le samedi suivant."
      },
      {
        question: "Quels sont les frais de livraison ?",
        answer: "Les frais de transport sont de 3€ à 4€ selon votre secteur. Le paiement se fait à la livraison par chèque ou espèces."
      },
      {
        question: "Puis-je composer mon colis librement ?",
        answer: "Oui, absolument ! Vous choisissez exactement ce que vous voulez, sans poids imposé. Vous ne payez que ce que vous commandez."
      },
      {
        question: "D'où viennent vos viandes ?",
        answer: "Toutes nos viandes proviennent de notre élevage familial à Saint-Mayeux : porcs sur paille, bœufs charolais à l'herbe. Circuit ultra-court garanti !"
      },
      {
        question: "Vos animaux sont-ils nourris sans OGM ?",
        answer: "Oui, nos porcs sont nourris avec les céréales de notre ferme, 100% sans OGM. Nos bovins sont à l'herbe avec complément de betteraves et épeautre de la ferme."
      },
      {
        question: "Proposez-vous des volailles ?",
        answer: "Oui, nous proposons des poulets de chair sur commande. Contactez-nous pour connaître les disponibilités."
      },
      {
        question: "Faut-il réserver pour venir à la boucherie ?",
        answer: "Non, pas besoin de réserver sauf si vous avez une grosse commande. Nous fonctionnons comme une boucherie traditionnelle."
      },
      {
        question: "Quels moyens de paiement acceptez-vous ?",
        answer: "À la boucherie : CB, chèque et espèces. Pour les livraisons : chèque et espèces uniquement (paiement à la réception)."
      }
    ]
  },

  // Call to Action final
  finalCTA: {
    title: "Prêt à déguster nos viandes ?",
    subtitle: "Commandez dès maintenant ou venez nous rencontrer à la boucherie",
    buttonText: "Appeler maintenant"
  },

  // SEO
  seo: {
    title: "Vente directe de viandes en Centre Bretagne - Tachon Jean-Christophe & Tata Aude",
    description: "Boucherie circuit court à Trévé : porcs sur paille, bœufs charolais à l'herbe. Livraison à domicile dans le Centre Bretagne. Note 4.6/5. ☎ 06 50 70 25 35",
    keywords: [
      "vente directe viande Centre Bretagne",
      "boucherie Trévé",
      "viande circuit court Loudéac",
      "porc sur paille 22",
      "bœuf charolais Côtes-d'Armor",
      "livraison viande domicile Bretagne",
      "Tachon Jean-Christophe",
      "Tata Aude",
      "viande fermier Saint-Mayeux",
      "colis viande personnalisé"
    ]
  },

  // Schema.org
  schema: {
    type: "ButcherShop",
    additionalType: "LocalBusiness",
    priceRange: "€€",
    areaServed: "Centre Bretagne"
  }
};