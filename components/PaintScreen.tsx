"use client";

import { useEffect, useState } from "react";
import "./ecran.css";

const titres: Record<string, string> = { about: "About me", projects: "Projects", skills: "Skills", journey: "My journey", contact: "Contact" };
const details = ".section-heading, .about-intro > *, .about-point, .project-card, .skill-card, .tech-badge, .experience-item, .contact-item";

export default function PaintScreen() {
  const [scene, setScene] = useState<{ id: string; n: number } | null>(null);

  // Grand écran peint quand on change de section
  useEffect(() => {
    let actuelle = "";
    let attente: number | undefined;
    let n = 0;
    const obs = new IntersectionObserver(
      (entrees) =>
        entrees.forEach((e) => {
          if (!e.isIntersecting || e.target.id === actuelle) return;
          actuelle = e.target.id;
          window.clearTimeout(attente);
          attente = window.setTimeout(() => setScene({ id: actuelle, n: ++n }), 200);
        }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    Object.keys(titres).forEach((id) => {
      const s = document.getElementById(id);
      if (s) obs.observe(s);
    });
    return () => {
      obs.disconnect();
      window.clearTimeout(attente);
    };
  }, []);

  // Chaque détail est peint quand il arrive à l'écran
  useEffect(() => {
    const obs = new IntersectionObserver((entrees) => {
      entrees
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          const el = e.target as HTMLElement;
          el.style.animationDelay = `${0.9 + (i % 10) * 0.15}s`;
          el.classList.add("detail-peint");
          obs.unobserve(el);
        });
    });
    document.querySelectorAll(details).forEach((el) => {
      el.classList.add("detail");
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  if (!scene) return null;

  return (
    <div className="ecran" key={scene.n} aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <div className={i % 2 ? "rang retour" : "rang"} key={i} style={{ "--d": `${i * 0.07}s` } as React.CSSProperties}>
          <span />
          <svg viewBox="0 0 120 40">
            <path d="M0 15h45v10H0z" fill="#b98552" />
            <path d="M45 10h20v20H45z" fill="#c9c4be" />
            <path d="M65 10c25-4 38 6 55 10-17 4-30 14-55 10z" fill="#f8f0e3" />
          </svg>
        </div>
      ))}
      <p>{titres[scene.id]}</p>
    </div>
  );
}
