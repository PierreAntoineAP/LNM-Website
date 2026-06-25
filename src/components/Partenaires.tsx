const PARTENAIRES = [
  { name: "Ligue Auvergne-Rhône-Alpes Natation", logo: "/images/partenaire-lara.png" },
  { name: "Crédit Mutuel", logo: "/images/partenaire-cm.png" },
  { name: "Région Auvergne-Rhône-Alpes", logo: "/images/partenaire-region.png" },
  { name: "Grand Lyon", logo: "/images/partenaire-grandlyon.png" },
  { name: "Ville de Lyon", logo: "/images/partenaire-lyon.png" },
  { name: "Speedo", logo: "/images/partenaire-speedo.png" },
  { name: "Eklya", logo: "/images/partenaire-eklya.png" },
  { name: "Even Sport", logo: "/images/partenaire-evensport.png" },
  { name: "Fédération Française de Natation", logo: "/images/partenaire-ffn.png" },
  { name: "Fédération Française Handisport", logo: "/images/partenaire-ffh.png" },
];

export default function Partenaires() {
  return (
    <section className="partenaires" id="partenaires">
      <div className="partenaires__inner">
        <span className="partenaires__label reveal">Ils nous font confiance</span>
        <div className="partenaires__grid">
          {PARTENAIRES.map((p) => (
            <img
              key={p.name}
              src={p.logo}
              alt={p.name}
              className="partenaire-logo reveal"
              title={p.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
