"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import HeroAnimated from "./HeroAnimated";

const DOT_RADIUS = 9.5;
const DOT_CIRC = 2 * Math.PI * DOT_RADIUS;

const SLIDES = [
  {
    video: "/videos/hero-1.mp4",
    image: "/images/hero-1.jpg",
    eyebrow: "Lyon Natation Métropole",
    title: "Champions\nde France",
    subtitle: "Relais mixte 4×50 NL — Mélora Trompette, Sofia Kolb, Max Combier, Nikita Baez",
    cta: "Découvrir le club",
    ctaTarget: "#club",
  },
  {
    video: "/videos/hero-2.mp4",
    image: "/images/hero-2.jpg",
    eyebrow: "Saison 2026 / 2027",
    title: "Inscriptions\nouvertes",
    subtitle: "2185 licenciés, 6 piscines, école de natation pour tous les niveaux à Lyon",
    cta: "S'inscrire maintenant",
    ctaTarget: "#inscription",
  },
  {
    video: "/videos/hero-3.mp4",
    image: "/images/hero-3.jpg",
    eyebrow: "École de Natation",
    title: "Nagez\ndès 2 ans",
    subtitle: "Jardin aquatique, bonnets bleu, rouge et noir — progressez à votre rythme",
    cta: "Voir les activités",
    ctaTarget: "#activites",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isTextVisible, setIsTextVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    setIsTextVisible(false);
    const t = setTimeout(() => setIsTextVisible(true), 300);
    return () => clearTimeout(t);
  }, [current]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const v = videoRefs.current[current];
    if (!v) return;
    if (isPlaying) v.play().catch(() => {});
    else v.pause();
  }, [current, isPlaying]);

  const handleTimeUpdate = useCallback(() => {
    const v = videoRefs.current[current];
    if (!v || !v.duration) return;
    setProgress(v.currentTime / v.duration);
  }, [current]);

  const handleEnded = useCallback(() => {
    setIsTextVisible(false);
    setProgress(0);
    setCurrent((p) => (p + 1) % SLIDES.length);
  }, []);

  const goToSlide = useCallback(
    (i: number) => {
      if (i === current) return;
      const v = videoRefs.current[current];
      if (v) { v.pause(); v.currentTime = 0; }
      setIsTextVisible(false);
      setProgress(0);
      setCurrent(i);
      setIsPlaying(true);
    },
    [current]
  );

  const scrollTo = useCallback((target: string) => {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const slide = SLIDES[current];

  return (
    <section className="hero" id="top" aria-label="Présentation Lyon Natation Métropole">
      {SLIDES.map((s, i) => (
        <video
          key={s.video}
          ref={(el) => { videoRefs.current[i] = el; }}
          className={`hero__video${i === current ? " hero__video--active" : ""}`}
          src={s.video}
          muted
          playsInline
          preload={i === current ? "auto" : "metadata"}
          poster={s.image}
          onTimeUpdate={i === current ? handleTimeUpdate : undefined}
          onEnded={i === current ? handleEnded : undefined}
          aria-hidden="true"
        />
      ))}

      {/* Fallback background — shown when video fails or before load */}
      <div
        className="hero__fallback"
        style={{
          background: `url(${slide.image}) center/cover no-repeat, var(--blue-dark)`,
        }}
        aria-hidden="true"
      />

      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__gradient-top" aria-hidden="true" />

      <div className={`hero__content${isTextVisible ? " hero__content--visible" : ""}`}>
        <HeroAnimated
          eyebrow={slide.eyebrow}
          title={slide.title}
          subtitle={slide.subtitle}
          ctaText={slide.cta}
          onCtaClick={() => scrollTo(slide.ctaTarget)}
          isVisible={isTextVisible}
        />

        <div className="hero__dots" role="tablist" aria-label="Navigation slides">
          {SLIDES.map((s, i) => (
            <button
              key={i}
              className={`hero__dot${i === current ? " hero__dot--active" : ""}`}
              onClick={() => goToSlide(i)}
              role="tab"
              aria-selected={i === current}
              aria-label={`Slide ${i + 1}`}
            >
              {i === current && (
                <svg className="hero__dot-ring" width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                  <circle cx="11" cy="11" r={DOT_RADIUS} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                  <circle
                    cx="11" cy="11" r={DOT_RADIUS}
                    fill="none" stroke="white" strokeWidth="2"
                    strokeLinecap="butt"
                    strokeDasharray={DOT_CIRC}
                    strokeDashoffset={DOT_CIRC * (1 - progress)}
                    transform="rotate(-90 11 11)"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      <button
        className="hero__progress"
        onClick={() => setIsPlaying((p) => !p)}
        aria-label={isPlaying ? "Mettre en pause" : "Reprendre"}
      >
        <svg width="44" height="44" viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
          <circle
            className="hero__progress-fill"
            cx="22" cy="22" r="18"
            fill="none" strokeWidth="1.5" strokeLinecap="butt" strokeDasharray="200"
            transform="rotate(-90 22 22)"
          />
        </svg>
        <span className="hero__progress-icon" aria-hidden="true">
          {isPlaying ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="white">
              <rect x="2" y="1.5" width="3" height="9" rx="0.5" />
              <rect x="7" y="1.5" width="3" height="9" rx="0.5" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="white">
              <path d="M3 1.5L10 6L3 10.5V1.5Z" />
            </svg>
          )}
        </span>
      </button>
    </section>
  );
}
