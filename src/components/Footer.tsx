import Link from "next/link";

const NAV = [
  { title: "Club", links: [{ label: "Notre histoire", href: "#club" }, { label: "L'équipe", href: "#equipe" }, { label: "Palmarès", href: "#palmares" }] },
  { title: "Pratique", links: [{ label: "Les activités", href: "#activites" }, { label: "Les piscines", href: "#piscines" }, { label: "S'inscrire", href: "#inscription" }] },
  { title: "Info", links: [{ label: "Actualités", href: "#actualites" }, { label: "Photos", href: "#photos" }, { label: "Contact", href: "#contact" }, { label: "Partenaires", href: "#partenaires" }] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <Link href="/" aria-label="Accueil">
            <img src="/logo-lnm-white.png" alt="Lyon Natation Métropole" />
          </Link>
          <p className="footer__brand-text">
            Club de natation fondé en 1928.<br />
            63 rue Bellecombe, 69006 Lyon<br />
            04 72 74 16 19 · contact@lyonnatationmetropole.com
          </p>
        </div>

        {NAV.map((col) => (
          <div key={col.title}>
            <p className="footer__col-title">{col.title}</p>
            <nav className="footer__links">
              {col.links.map((l) => (
                <a key={l.href} href={l.href} className="footer__link">{l.label}</a>
              ))}
            </nav>
          </div>
        ))}
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Lyon Natation Métropole</span>
        <div className="footer__socials">
          <a
            href="https://www.instagram.com/lyon_natation_metropole"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
            aria-label="Instagram"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="https://www.facebook.com/lyonnatationmetropole"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social"
            aria-label="Facebook"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
