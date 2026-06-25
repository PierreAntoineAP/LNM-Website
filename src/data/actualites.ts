export interface Article {
  id: string;
  slug: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
}

export const articles: Article[] = [
  {
    id: "1",
    slug: "champions-france-relais-mixte-2026",
    tag: "Compétition",
    date: "12 juin 2026",
    title: "Relais mixte 4×50 NL champions de France",
    excerpt:
      "Mélora Trompette, Sofia Kolb, Max Combier et Nikita Baez ont décroché le titre de champions de France du relais mixte 4×50 nage libre. Une performance historique pour le club.",
    image: "/images/actu-1.jpg",
  },
  {
    id: "2",
    slug: "inscriptions-saison-2026-2027",
    tag: "Inscriptions",
    date: "24 juin 2026",
    title: "Ouverture des inscriptions saison 2026/2027",
    excerpt:
      "Les inscriptions pour la saison 2026/2027 ouvrent le 24 juin pour les adhérents actuels et le 7 juillet pour tous. Tests de niveau à la piscine de Vaise et Tronchet.",
    image: "/images/actu-2.jpg",
  },
  {
    id: "3",
    slug: "nikita-baez-championnats-monde",
    tag: "International",
    date: "5 juin 2026",
    title: "Nikita Baez qualifié pour les Championnats du Monde",
    excerpt:
      "Notre nageur Nikita Baez s'est qualifié pour les Championnats du Monde à Singapour sur le 50m nage libre, se classant parmi les meilleurs nageurs français.",
    image: "/images/actu-3.jpg",
  },
  {
    id: "4",
    slug: "boutique-speedo-ouverte",
    tag: "Club",
    date: "1 juin 2026",
    title: "La boutique Speedo est ouverte",
    excerpt:
      "Un espace équipement Speedo est désormais accessible via votre compte adhérent. Bénéficiez de réductions sur les maillots, textiles et accessoires d'entraînement.",
    image: "/images/actu-4.jpg",
  },
  {
    id: "5",
    slug: "recrutement-officiels-benevoles",
    tag: "Bénévolat",
    date: "20 mai 2026",
    title: "Rejoignez l'équipe des officiels bénévoles",
    excerpt:
      "Le club recherche des chronométreurs, juges, starters et arbitres bénévoles pour les compétitions. Formation assurée, aucune expérience préalable requise.",
    image: "/images/actu-5.jpg",
  },
];
