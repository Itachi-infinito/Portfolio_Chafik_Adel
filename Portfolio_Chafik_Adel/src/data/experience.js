// Dates, intitulés et missions alignés sur public/CV_Adel_Chafik.pdf.
// Aucun nom de client DVC. Lu par la page Expérience et par l'accueil.
export const experiences = [
  {
    period: "sept. 2025 – aujourd'hui",
    type: "CDI",
    role: "Ingénieur électronique, développement & production",
    company: "DVC",
    place: "DVC · Nivelles",
    missions: [
      "Conçu un tracker IoT anti-vol B2B pour câbles électriques : PCB au format étroit (15 × 250 mm), encapsulé en résine, IP67.",
      "Routé des PCB haute densité sous Altium Designer : lignes RF 50 Ω, adaptation d'antennes, coexistence LTE-M / LoRaWAN / GNSS.",
      "Développé le firmware embarqué en C (Nordic) et validé les prototypes sur bancs de test : mesures, débogage hardware et firmware.",
      "Encadré les équipes de production et assuré le lien avec les clients : planning, commandes, suivi qualité et reporting technique.",
      "Réparation et diagnostic de cartes électroniques industrielles.",
    ],
  },
  {
    period: "janv. – juin 2025",
    type: "Stage",
    role: "Stagiaire ingénieur hardware",
    company: "Thales Alenia Space",
    place: "Thales Alenia Space · Belgique",
    missions: [
      "Conçu un convertisseur buck-boost inverseur pour propulseurs à effet Hall (moteurs plasmiques de satellite).",
      "Mis au point une régulation à double boucle tension / courant (PI) : stabilité validée par Bode et SIMetrix, réponse dynamique optimisée.",
      "Réalisé le PCB complet sous KiCad (CEM, plans de masse), préparé les bancs de test et débogué les boucles de régulation.",
    ],
  },
  {
    period: "janv. – avr. 2023",
    type: "Stage",
    role: "Stagiaire ingénieur hardware",
    company: "CISSOID",
    place: "CISSOID · Louvain-la-Neuve",
    missions: [
      "Développé des plans de test pour des MOSFETs.",
      "Conçu et amélioré un PCB sous Altium Designer.",
      "Validation expérimentale de composants électroniques.",
    ],
  },
]

export const academics = [
  {
    title: "Robot mobile autonome",
    text: "Coordination technique d'une équipe pluridisciplinaire, régulation PID et sécurité embarquée.",
    project: "titan-striker", // même projet que la fiche Titan Striker
  },
  {
    title: "Convertisseur buck-boost inversé",
    text: "Simulation, schéma et PCB, puis validation expérimentale en laboratoire.",
  },
  {
    title: "Montre connectée pour coureurs (IoT)",
    text: "Capteurs, communication sans fil, interface utilisateur et choix d'architecture.",
  },
]
