"use client";
import { useEffect, useRef, useState } from "react";

const EVENTS = [
  { year: "1928", text: "Fondation du Club Nautique Perrachois le 14 août, premier club de natation de Lyon.", side: "left" as const },
  { year: "1929", text: "Adoption des couleurs bleu et rouge, qui restent les couleurs officielles du club.", side: "right" as const },
  { year: "1965", text: "Fusion de plusieurs clubs lyonnais pour former « Lyon Natation Sporting Perrache ».", side: "left" as const },
  { year: "1968", text: "Inauguration de la piscine de Vaise — première grande infrastructure dédiée au club.", side: "right" as const },
  { year: "1968", text: "Premier nageur du club sélectionné aux Jeux Olympiques de Mexico.", side: "left" as const },
  { year: "2015", text: "Le club prend son nom actuel : Lyon Natation Métropole, pour refléter son rayonnement sur tout le Grand Lyon.", side: "right" as const },
  { year: "2026", text: "Relais mixte 4×50 NL sacré champions de France — 36 titres nationaux au total.", side: "left" as const },
];

export default function Timeline() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [fillPct, setFillPct] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-active");
        });
      },
      { threshold: 0.5 }
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const onScroll = () => {
      const rect = wrap.getBoundingClientRect();
      const visible = window.innerHeight - rect.top;
      const pct = Math.min(Math.max(visible / rect.height, 0), 1);
      setFillPct(pct * 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="timeline" id="club">
      <div className="timeline__header container">
        <span className="eyebrow reveal">Notre histoire</span>
        <h2 className="section-title reveal">
          Depuis 1928
        </h2>
      </div>

      <div className="timeline__inner" ref={wrapRef}>
        <div className="timeline__line">
          <div
            className="timeline__line-fill"
            ref={lineRef}
            style={{ height: `${fillPct}%` }}
          />
        </div>

        <div className="timeline__items">
          {EVENTS.map((e, i) => (
            <div
              key={i}
              className={`timeline__item timeline__item--${e.side}`}
              ref={(el) => { itemRefs.current[i] = el; }}
            >
              {e.side === "left" && (
                <div className="timeline__content">
                  <div className="timeline__year">{e.year}</div>
                  <p className="timeline__text">{e.text}</p>
                </div>
              )}
              <div className="timeline__dot-wrap">
                <div className="timeline__dot" />
              </div>
              {e.side === "right" && (
                <div className="timeline__content">
                  <div className="timeline__year">{e.year}</div>
                  <p className="timeline__text">{e.text}</p>
                </div>
              )}
              {e.side === "left" && <div className="timeline__empty" />}
              {e.side === "right" && <div className="timeline__empty" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
