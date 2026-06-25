const PISCINES = [
  {
    name: "Piscine de Vaise",
    arrdt: "69009 Lyon",
    maps: "https://maps.google.com/?q=Piscine+de+Vaise+Lyon",
    image: "/images/piscine-vaise.jpg",
  },
  {
    name: "Tony Bertrand",
    arrdt: "69007 Lyon",
    maps: "https://maps.google.com/?q=Centre+Nautique+Tony+Bertrand+Lyon",
    image: "/images/piscine-tony-bertrand.jpg",
  },
  {
    name: "Piscine de Charial",
    arrdt: "69003 Lyon",
    maps: "https://maps.google.com/?q=Piscine+de+Charial+Lyon",
    image: "/images/piscine-charial.jpg",
  },
  {
    name: "Piscine de Tronchet",
    arrdt: "69006 Lyon",
    maps: "https://maps.google.com/?q=Piscine+de+Tronchet+Lyon",
    image: "/images/piscine-tronchet.jpg",
  },
  {
    name: "Piscine de Delessert",
    arrdt: "69007 Lyon",
    maps: "https://maps.google.com/?q=Piscine+de+Delessert+Lyon",
    image: "/images/piscine-delessert.jpg",
  },
  {
    name: "Saint-Exupéry",
    arrdt: "69004 Lyon",
    maps: "https://maps.google.com/?q=Piscine+Saint-Exupery+Lyon",
    image: "/images/piscine-saint-exupery.jpg",
  },
];

export default function Piscines() {
  return (
    <section className="piscines" id="piscines">
      <div className="piscines__header">
        <span className="eyebrow reveal">Nos infrastructures</span>
        <h2 className="section-title reveal">6 piscines à Lyon</h2>
      </div>
      <div className="piscines__grid">
        {PISCINES.map((p, i) => (
          <div key={i} className="piscine-card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
            <img className="piscine-card__img" src={p.image} alt={p.name} />
            <div className="piscine-card__overlay" aria-hidden="true" />
            <div className="piscine-card__body">
              <div className="piscine-card__name">{p.name}</div>
              <div className="piscine-card__addr">{p.arrdt}</div>
              <a
                href={p.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="piscine-card__maps"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M6 1C4.067 1 2.5 2.567 2.5 4.5c0 2.7 3.5 6.5 3.5 6.5s3.5-3.8 3.5-6.5C9.5 2.567 7.933 1 6 1Z" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="6" cy="4.5" r="1.2" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                Voir sur Maps
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
