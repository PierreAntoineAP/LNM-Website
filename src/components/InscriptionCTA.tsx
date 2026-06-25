export default function InscriptionCTA() {
  return (
    <section className="inscription-cta" id="inscription">
      <div className="inscription-cta__inner">
        <span className="inscription-cta__eyebrow">Saison 2026 / 2027</span>
        <h2 className="inscription-cta__title">
          Rejoignez<br />Lyon Natation
        </h2>
        <p className="inscription-cta__sub">
          Inscriptions ouvertes aux adhérents actuels dès le 24 juin, puis à tous dès le 7 juillet.
          Tests de niveau sur les piscines de Vaise et Tronchet.
        </p>
        <div className="inscription-cta__actions">
          <a
            href="https://lyonnatationmetropole.monclub.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inscription-cta__btn-primary"
          >
            S&apos;inscrire en ligne
          </a>
          <a href="#contact" className="inscription-cta__btn-outline">
            Nous contacter
          </a>
        </div>
      </div>
    </section>
  );
}
