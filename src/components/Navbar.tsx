"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { label: "Le Club", href: "#club" },
  { label: "Activités", href: "#activites" },
  { label: "Actualités", href: "#actualites" },
  { label: "Piscines", href: "#piscines" },
  { label: "Partenaires", href: "#partenaires" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "nav--scrolled" : "nav--top"}`}>
      <Link href="/" className="nav__logo" aria-label="Lyon Natation Métropole — Accueil">
        <img src="/logo-lnm.png" alt="LNM" />
      </Link>

      <div className="nav__links">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="nav__link">
            {l.label}
          </a>
        ))}
      </div>

      <a href="#inscription" className="nav__cta">
        S&apos;inscrire
      </a>

      <button className="nav__hamburger" aria-label="Menu">
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
