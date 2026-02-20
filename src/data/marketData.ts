import { MarketOpportunity } from '../types';

export const marketOpportunities: MarketOpportunity[] = [
  {
    id: "1",
    domain: "Énergie & Environnement",
    lossAmount: 4.5,
    lossUnit: "trillions",
    description: "Pertes annuelles mondiales dues à l'inefficacité énergétique et aux dommages environnementaux",
    icon: "⚡",
    solutions: [
      {
        id: "1-1",
        title: "Systèmes de Gestion d'Énergie Intelligents",
        description: "Plateforme IA pour optimiser la consommation énergétique en temps réel",
        implementation: "Développement d'algorithmes prédictifs et intégration avec les compteurs intelligents",
        expectedImpact: "Réduction de 30-40% des pertes énergétiques",
        timeframe: "2-3 ans",
        requiredResources: ["IA/ML", "IoT", "Cloud Computing", "Data Analytics"]
      },
      {
        id: "1-2",
        title: "Technologies de Capture et Stockage du Carbone",
        description: "Solutions innovantes pour capturer et stocker le CO2 industriel",
        implementation: "Développement de matériaux avancés et systèmes de filtration",
        expectedImpact: "Réduction de 50% des émissions de carbone",
        timeframe: "5-7 ans",
        requiredResources: ["R&D Chimie", "Ingénierie", "Capital Important", "Partenariats Industriels"]
      }
    ],
    marketPotential: {
      totalMarketSize: 1500,
      growthRate: 12.5,
      competitorCount: 150,
      barriersToEntry: ["R&D intensif", "Réglementations strictes", "Investissements élevés"],
      targetAudience: "Industries, Gouvernements, Particuliers",
      keySuccessFactors: ["Innovation technologique", "Conformité réglementaire", "Scalabilité"]
    }
  },
  {
    id: "2",
    domain: "Santé & Pharmaceutique",
    lossAmount: 3.2,
    lossUnit: "trillions",
    description: "Pertes annuelles dues aux erreurs médicales, inefficacités du système de santé et maladies évitables",
    icon: "🏥",
    solutions: [
      {
        id: "2-1",
        title: "Plateforme de Diagnostic par IA",
        description: "Système d'aide au diagnostic médical utilisant l'intelligence artificielle",
        implementation: "Entraînement de modèles ML sur d'immenses bases de données médicales",
        expectedImpact: "Réduction de 60% des erreurs de diagnostic",
        timeframe: "3-5 ans",
        requiredResources: ["IA/ML", "Données médicales", "Experts médicaux", "Certifications"]
      },
      {
        id: "2-2",
        title: "Système de Gestion de Santé Intégré",
        description: "Plateforme unifiée pour la gestion des dossiers patients et la coordination des soins",
        implementation: "Intégration des systèmes hospitaliers et développement d'API sécurisées",
        expectedImpact: "Amélioration de 40% de l'efficacité du système de santé",
        timeframe: "4-6 ans",
        requiredResources: ["Développement Software", "Sécurité des données", "Intégration Systèmes", "Formation"]
      }
    ],
    marketPotential: {
      totalMarketSize: 8000,
      growthRate: 8.7,
      competitorCount: 500,
      barriersToEntry: ["Certifications médicales", "Protection des données", "R&D important"],
      targetAudience: "Hôpitaux, Cliniques, Assurances, Patients",
      keySuccessFactors: ["Précision", "Conformité HIPAA/GDPR", "Expérience utilisateur"]
    }
  },
  {
    id: "3",
    domain: "Finance & Fintech",
    lossAmount: 2.8,
    lossUnit: "trillions",
    description: "Pertes annuelles dues à la fraude financière, inefficacités bancaires et coûts de transaction",
    icon: "💰",
    solutions: [
      {
        id: "3-1",
        title: "Plateforme de Détection de Fraude par Blockchain",
        description: "Système de détection et prévention de fraudes utilisant la blockchain et l'IA",
        implementation: "Développement de smart contracts et algorithmes de détection d'anomalies",
        expectedImpact: "Réduction de 80% des fraudes financières",
        timeframe: "2-4 ans",
        requiredResources: ["Blockchain", "IA/ML", "Cybersécurité", "Partenariats Bancaires"]
      },
      {
        id: "3-2",
        title: "Système de Paiement Décentralisé",
        description: "Infrastructure de paiement cross-border instantané et à faible coût",
        implementation: "Développement de protocoles de paiement et intégration avec les banques",
        expectedImpact: "Réduction de 70% des coûts de transaction",
        timeframe: "3-5 ans",
        requiredResources: ["Blockchain", "Développement Backend", "Compliance", "Liquidité"]
      }
    ],
    marketPotential: {
      totalMarketSize: 12000,
      growthRate: 15.3,
      competitorCount: 800,
      barriersToEntry: ["Réglementations financières", "Confiance du marché", "Capital important"],
      targetAudience: "Banques, Fintechs, Entreprises, Particuliers",
      keySuccessFactors: ["Sécurité", "Vitesse", "Coût", "Conformité"]
    }
  },
  {
    id: "4",
    domain: "Supply Chain & Logistique",
    lossAmount: 2.1,
    lossUnit: "trillions",
    description: "Pertes annuelles dues aux inefficacités de la chaîne d'approvisionnement, gaspillage et pertes de marchandises",
    icon: "📦",
    solutions: [
      {
        id: "4-1",
        title: "Plateforme de Supply Chain Intelligente",
        description: "Système de gestion de chaîne d'approvisionnement avec IA et IoT",
        implementation: "Intégration de capteurs IoT et algorithmes d'optimisation",
        expectedImpact: "Réduction de 45% des pertes logistiques",
        timeframe: "2-3 ans",
        requiredResources: ["IoT", "IA/ML", "Cloud", "Partenariats Logistiques"]
      },
      {
        id: "4-2",
        title: "Système de Traçabilité par Blockchain",
        description: "Solution de traçabilité complète des produits de la production à la livraison",
        implementation: "Développement de registres blockchain et interfaces utilisateurs",
        expectedImpact: "Amélioration de 60% de la transparence et réduction des pertes",
        timeframe: "3-4 ans",
        requiredResources: ["Blockchain", "IoT", "Développement Mobile", "Intégration ERP"]
      }
    ],
    marketPotential: {
      totalMarketSize: 5000,
      growthRate: 11.2,
      competitorCount: 350,
      barriersToEntry: ["Infrastructure", "Partenariats", "Adoption technologique"],
      targetAudience: "Manufacturiers, Distributeurs, Retailers, Transporteurs",
      keySuccessFactors: ["Fiabilité", "Scalabilité", "Intégration", "Coût"]
    }
  },
  {
    id: "5",
    domain: "Cybersécurité",
    lossAmount: 1.8,
    lossUnit: "trillions",
    description: "Pertes annuelles dues aux cyberattaques, vols de données et temps d'arrêt des systèmes",
    icon: "🔒",
    solutions: [
      {
        id: "5-1",
        title: "Plateforme de Sécurité Autonome par IA",
        description: "Système de cybersécurité qui détecte et neutralise les menaces en temps réel",
        implementation: "Développement d'algorithmes de détection de menaces et systèmes de réponse automatique",
        expectedImpact: "Réduction de 75% des incidents de sécurité",
        timeframe: "2-4 ans",
        requiredResources: ["IA/ML", "Cybersécurité", "Big Data", "Cloud Computing"]
      },
      {
        id: "5-2",
        title: "Solution de Zero Trust Architecture",
        description: 'Infrastructure de sécurité basée sur le principe de "ne jamais faire confiance, toujours vérifier"',
        implementation: "Développement de systèmes d'authentification multi-facteurs et segmentation réseau",
        expectedImpact: "Réduction de 85% des violations de données",
        timeframe: "3-5 ans",
        requiredResources: ["Cybersécurité", "Identity Management", "Network Security", "DevSecOps"]
      }
    ],
    marketPotential: {
      totalMarketSize: 2500,
      growthRate: 14.8,
      competitorCount: 600,
      barriersToEntry: ["Expertise technique", "Certifications", "Confiance du marché"],
      targetAudience: "Entreprises, Gouvernements, Fournisseurs Cloud, MSPs",
      keySuccessFactors: ["Efficacité", "Facilité d'intégration", "Support", "Innovation"]
    }
  },
  {
    id: "6",
    domain: "Agriculture & Alimentation",
    lossAmount: 1.4,
    lossUnit: "trillions",
    description: "Pertes annuelles dues au gaspillage alimentaire, inefficacités agricoles et pertes de récoltes",
    icon: "🌾",
    solutions: [
      {
        id: "6-1",
        title: "Agriculture de Précision par IA",
        description: "Système d'optimisation agricole utilisant l'IA, les drones et les capteurs IoT",
        implementation: "Développement de modèles de prédiction et intégration avec équipements agricoles",
        expectedImpact: "Augmentation de 35% des rendements et réduction de 40% des pertes",
        timeframe: "3-5 ans",
        requiredResources: ["IA/ML", "IoT", "Drones", "Agriculture"]
      },
      {
        id: "6-2",
        title: "Plateforme de Gestion du Gaspillage Alimentaire",
        description: "Système de suivi et redistribution des surplus alimentaires",
        implementation: "Développement d'app mobile et plateforme de matching offre-demande",
        expectedImpact: "Réduction de 50% du gaspillage alimentaire",
        timeframe: "2-3 ans",
        requiredResources: ["Développement Mobile", "Logistique", "Partenariats", "Data Analytics"]
      }
    ],
    marketPotential: {
      totalMarketSize: 3500,
      growthRate: 9.5,
      competitorCount: 250,
      barriersToEntry: ["Adoption technologique", "Partenariats", "Infrastructure"],
      targetAudience: "Agriculteurs, Distributeurs, Restaurateurs, Consommateurs",
      keySuccessFactors: ["Simplicité", "Coût", "Impact environnemental", "Scalabilité"]
    }
  }
];
