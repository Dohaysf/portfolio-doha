"use client";
import { useEffect, useState } from "react";

const pages = [
  ["📖", "Mon histoire", "Doha Yousfi. Tournez la page."],
  ["👩‍💻", "Qui suis-je ?", "Ingénieure en informatique, diplômée de l’ENSA Oujda (2021–2026)."],
  ["✨", "Ce que je fais", "Des applications web full-stack, avec de l’intelligence artificielle : LLM, RAG et agents conversationnels."],
  ["🚑", "Sur le terrain", "Deux stages chez Heuristik Partners Maroc : SGUM en 2025, puis MedAssist en 2026."],
  ["🧰", "Mes outils", "React, Next.js, Node.js, Spring Boot, Python, Docker et plusieurs bases de données."],
  ["💌", "La suite", "Le prochain chapitre peut s’écrire avec vous. Contactez-moi !"],
];

export default function Book() {
  const [n, setN] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setN((x) => (x + 1) % 4), 4500);
    return () => clearInterval(t);
  }, [auto]);
  const go = (x: number) => { setAuto(false); setN((x + 4) % 4); };
  const face = (i: number, side: string) => (
    <div className={`face ${side}`}>
      <i>{pages[i][0]}</i><h3>{pages[i][1]}</h3><p>{pages[i][2]}</p><small>{i + 1}</small>
    </div>
  );
  return (
    <div className="bookwrap">
      <div className="book">
        {[0, 1, 2].map((i) => (
          <div key={i} className={i < n ? "leaf turned" : "leaf"} style={{ zIndex: i < n ? i + 1 : 3 - i }} onClick={() => go(i < n ? i : i + 1)}>
            {face(i * 2, "front")}{face(i * 2 + 1, "back")}
          </div>
        ))}
      </div>
      <p className="controls">
        <button onClick={() => go(n - 1)} aria-label="Page précédente">←</button>
        <span>{n + 1} / 4</span>
        <button onClick={() => go(n + 1)} aria-label="Page suivante">→</button>
      </p>
    </div>
  );
}
