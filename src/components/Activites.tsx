const ACTIVITES = [
  {
    cat: "Enfants · dès 2 ans",
    name: "Jardin Aquatique",
    desc: "Initiation aquatique ludique pour les tout-petits. Découverte de l'eau dans un espace aménagé et sécurisé.",
    ages: "2 – 4 ans",
    image: "/images/activite-jardin.jpg",
  },
  {
    cat: "Enfants · École de Natation",
    name: "Bonnets Bleu → Noir",
    desc: "Progression par niveaux : Bleu Étoilé, Bleu, Rouge, Noir. Chaque bonnet valide un palier de maîtrise aquatique.",
    ages: "4 – 15 ans",
    image: "/images/activite-ecole.jpg",
  },
  {
    cat: "Ados & Adultes",
    name: "Natation Compétition",
    desc: "Entraînements réguliers avec coachs diplômés, participation aux compétitions régionales et nationales.",
    ages: "12 ans et +",
    image: "/images/activite-competition.jpg",
  },
  {
    cat: "Adultes · Débutants",
    name: "Natation Loisir",
    desc: "Apprentissage ou perfectionnement pour adultes débutants. 1 ou 2 nages au choix, à votre rythme.",
    ages: "15 ans et +",
    image: "/images/activite-loisir.jpg",
  },
  {
    cat: "Adultes · Forme",
    name: "Aquaforme",
    desc: "Séances de fitness aquatique animées par un éducateur. Idéal pour tonifier et se dépenser sans impact articulaire.",
    ages: "15 ans et +",
    image: "/images/activite-aquaforme.jpg",
  },
  {
    cat: "Adultes · Sécurité",
    name: "Prépa BNSSA & EPS",
    desc: "Préparation aux épreuves de natation du BNSSA et du bac EPS. Programme adapté aux exigences officielles.",
    ages: "15 ans et +",
    image: "/images/activite-bnssa.jpg",
  },
];

export default function Activites() {
  return (
    <section className="activites" id="activites">
      <div className="container">
        <span className="eyebrow reveal">Nos activités</span>
        <h2 className="section-title reveal">Pour tous les niveaux</h2>
      </div>
      <div className="activites__grid container">
        {ACTIVITES.map((a, i) => (
          <div key={i} className="activite-card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
            <div className="activite-card__img-wrap">
              <img className="activite-card__img" src={a.image} alt={a.name} />
            </div>
            <div className="activite-card__body">
              <p className="activite-card__cat">{a.cat}</p>
              <h3 className="activite-card__name">{a.name}</h3>
              <p className="activite-card__desc">{a.desc}</p>
              <span className="activite-card__ages">{a.ages}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
