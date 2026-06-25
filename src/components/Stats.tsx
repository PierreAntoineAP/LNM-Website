"use client";
import { useEffect, useRef, useState } from "react";

const STATS = [
  { number: "2185", suffix: "", label: "Licenciés", sub: "saison 2025/2026" },
  { number: "6", suffix: "", label: "Piscines", sub: "à Lyon et Métropole" },
  { number: "24", suffix: "", label: "Éducateurs", sub: "diplômés d'État" },
  { number: "36", suffix: "", label: "Titres nationaux", sub: "championnats de France seniors" },
];

function useCountUp(target: number, duration: number, active: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return value;
}

function StatCard({ number, suffix, label, sub, active }: (typeof STATS)[0] & { active: boolean }) {
  const n = useCountUp(parseInt(number), 1600, active);
  return (
    <div className="stat-card">
      <div className="stat-card__number">
        {n.toLocaleString("fr-FR")}<span>{suffix}</span>
      </div>
      <div className="stat-card__label">{label}</div>
      <div className="stat-card__sub">{sub}</div>
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); io.disconnect(); } },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="stats" ref={ref}>
      <div className="stats__grid">
        {STATS.map((s) => (
          <StatCard key={s.label} {...s} active={active} />
        ))}
      </div>
    </section>
  );
}
