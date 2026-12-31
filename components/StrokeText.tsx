"use client";

import { useEffect, useRef } from "react";
import { lettres } from "./strokes";

export default function StrokeText({ texte, pinceaux = 3, className = "" }: { texte: string; pinceaux?: number; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  let x = 0;
  const coups: string[] = [];
  for (const c of texte.toUpperCase()) {
    lettres[c]?.split("|").forEach((coup) =>
      coups.push("M" + coup.split(" ").map((p) => { const [a, b] = p.split(",").map(Number); return `${a + x} ${b}`; }).join(" L")),
    );
    x += c === " " ? 7 : 12;
  }

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const traits = Array.from(svg.querySelectorAll<SVGPathElement>(".trait"));
    const outils = Array.from(svg.querySelectorAll<SVGGElement>(".outil"));
    traits.forEach((t) => { t.style.strokeDasharray = `${t.getTotalLength()} 999`; t.style.strokeDashoffset = `${t.getTotalLength()}`; });
    let image = 0;
    const lancer = () => {
      const debut = performance.now();
      const dessiner = (maintenant: number) => {
        let reste = false;
        outils.forEach((outil, k) => {
          let parcouru = ((maintenant - debut) / 1000) * 70;
          let visible = false;
          for (let i = k; i < traits.length; i += outils.length) {
            const longueur = traits[i].getTotalLength();
            const fait = Math.max(0, Math.min(longueur, parcouru));
            traits[i].style.strokeDashoffset = `${longueur - fait}`;
            if (parcouru >= 0 && parcouru < longueur) {
              const p = traits[i].getPointAtLength(fait);
              outil.setAttribute("transform", `translate(${p.x} ${p.y})`);
              visible = true;
            }
            parcouru -= longueur;
          }
          outil.style.opacity = visible ? "1" : "0";
          reste = reste || visible;
        });
        if (reste) image = requestAnimationFrame(dessiner);
        else svg.classList.add("propre");
      };
      image = requestAnimationFrame(dessiner);
    };
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { obs.disconnect(); lancer(); } });
    obs.observe(svg);
    return () => { obs.disconnect(); cancelAnimationFrame(image); };
  }, [texte]);

  return (
    <svg ref={ref} className={`lettrage ${className}`} viewBox={`-2 -5 ${x} 19`} role="img" aria-label={texte}>
      {coups.map((d, i) => <path key={i} className="trait" d={d} />)}
      {Array.from({ length: pinceaux }, (_, i) => (
        <g className="outil" key={i} style={{ opacity: 0 }}>
          <path d="M0 0 C1.6-.5 2-2 1.6-3L.8-2.6C0-2 -.2-1 0 0Z" fill="#6e1f36" />
          <path d="M.8-2.6 1.6-3 2.3-4 1.5-4.4Z" fill="#aaa39c" />
          <path d="M1.7-4.2 2.3-3.9 4.6-7.6 4-8Z" fill="#b98552" />
        </g>
      ))}
    </svg>
  );
}
