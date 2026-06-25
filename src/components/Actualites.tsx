"use client";
import { useState, useCallback } from "react";
import Link from "next/link";
import { articles } from "@/data/actualites";

export default function Actualites() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + articles.length) % articles.length),
    []
  );
  const next = useCallback(
    () => setCurrent((c) => (c + 1) % articles.length),
    []
  );

  const article = articles[current];

  return (
    <section className="actus" id="actualites">
      <div className="actus__inner">
        {/* Texte gauche */}
        <div className="actus__left">
          <span className="actus__label">{article.tag}</span>
          <p className="actus__date">{article.date}</p>
          <h2 className="actus__title">{article.title}</h2>
          <p className="actus__excerpt">{article.excerpt}</p>

          <Link href={`/actualites/${article.slug}`} className="actus__read">
            Lire l&apos;article
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          {/* Navigation */}
          <div className="actus__nav">
            <button className="actus__arrow" onClick={prev} aria-label="Article précédent">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M12 4L6 10L12 16" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="actus__arrow" onClick={next} aria-label="Article suivant">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M8 4L14 10L8 16" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <span className="actus__counter">
              <strong>{current + 1}</strong> / {articles.length}
            </span>
          </div>
        </div>

        {/* Image droite */}
        <div className="actus__right">
          <Link href={`/actualites/${article.slug}`} className="actus__img-wrap" aria-label={article.title}>
            <img
              src={article.image}
              alt={article.title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <span className="actus__img-tag">{article.tag}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
