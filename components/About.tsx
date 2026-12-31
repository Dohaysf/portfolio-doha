"use client";
import { useEffect, useRef, type PointerEvent } from "react";

const panels = [
  ["Qui je suis", "Ingénieure en informatique, diplômée de l’ENSA Oujda."],
  ["Ce que je construis", "Des applications web full-stack, de l’interface jusqu’à l’API."],
  ["Mon domaine", "L’intelligence artificielle intégrée au web : LLM, RAG et agents conversationnels."],
  ["Sur le terrain", "Deux stages chez Heuristik Partners Maroc, sur les projets SGUM et MedAssist."],
];

function light(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
  e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
}

export default function About() {
  const box = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = () => {
      const s = box.current, t = track.current;
      if (!s || !t) return;
      const p = Math.min(1, Math.max(0, -s.getBoundingClientRect().top / (s.offsetHeight - window.innerHeight)));
      t.style.transform = `translateX(${-p * Math.max(0, t.scrollWidth - window.innerWidth)}px)`;
      s.style.setProperty("--a", String(p));
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", move);
    return () => { window.removeEventListener("scroll", move); window.removeEventListener("resize", move); };
  }, []);
  return (
    <section id="about" className="story" lang="fr" ref={box}>
      <div className="view">
        <h2>À propos de moi</h2>
        <div className="track" ref={track}>
          {panels.map(([t, d], i) => (
            <article key={t} onPointerMove={light}>
              <span>0{i + 1}</span><h3>{t}</h3><p>{d}</p>
            </article>
          ))}
        </div>
        <div className="gauge" />
      </div>
    </section>
  );
}
