"use client";
import { useEffect } from "react";
import Hero from "@/components/Hero";
import Actualites from "@/components/Actualites";
import Stats from "@/components/Stats";
import Timeline from "@/components/Timeline";
import Activites from "@/components/Activites";
import Piscines from "@/components/Piscines";
import InscriptionCTA from "@/components/InscriptionCTA";
import Partenaires from "@/components/Partenaires";

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function HomePage() {
  useScrollReveal();

  return (
    <main>
      <Hero />
      <Actualites />
      <Stats />
      <Timeline />
      <Activites />
      <Piscines />
      <InscriptionCTA />
      <Partenaires />
    </main>
  );
}
