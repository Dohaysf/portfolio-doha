"use client";

import { useEffect } from "react";
import "./studio.css";

const textes = "main p, .about-heading, .skill-card h3, .tech-list, .experience-content, .contact-item, .project-card";

export default function PaintStudio() {
  useEffect(() => {
    const images: number[] = [];
    const ajouts: HTMLElement[] = [];

    // Textes et cartes : dévoilés ligne par ligne derrière un pinceau
    const peindre = (el: HTMLElement) => {
      const lignes = Math.max(1, Math.min(6, Math.round(el.offsetHeight / 32)));
      const pinceau = document.body.appendChild(document.createElement("i"));
      pinceau.className = "petit-pinceau";
      ajouts.push(pinceau);
      const debut = performance.now();
      const duree = 500 + lignes * 250;
      const avancer = (t: number) => {
        const p = Math.min(1, (t - debut) / duree) * lignes;
        const l = Math.min(lignes - 1, Math.floor(p));
        const x = (p - l) * 100, haut = (l / lignes) * 100, bas = ((l + 1) / lignes) * 100;
        el.style.opacity = "1";
        el.style.clipPath = `polygon(0 0,100% 0,100% ${haut}%,${x}% ${haut}%,${x}% ${bas}%,0 ${bas}%)`;
        const r = el.getBoundingClientRect();
        pinceau.style.transform = `translate(${r.left + (r.width * x) / 100}px, ${r.top + (r.height * (haut + bas)) / 200 - 50}px)`;
        if (p < lignes) images.push(requestAnimationFrame(avancer));
        else { el.style.clipPath = ""; pinceau.remove(); }
      };
      images.push(requestAnimationFrame(avancer));
    };
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { obs.unobserve(e.target); peindre(e.target as HTMLElement); }
    }), { rootMargin: "0px 0px -10% 0px" });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll<HTMLElement>(textes).forEach((el) => { el.style.opacity = "0"; obs.observe(el); });
    }

    // Grand pinceau sur les projets, et réunion finale au pied de page
    const vue = new IntersectionObserver((es) => es.forEach((e) => {
      e.target.classList.toggle("actif", e.isIntersecting);
    }), { rootMargin: "0px 0px -20% 0px" });
    const projets = document.getElementById("projects");
    const fin = document.querySelector("footer");
    if (projets) vue.observe(projets);
    if (fin) vue.observe(fin);

    return () => { obs.disconnect(); vue.disconnect(); images.forEach(cancelAnimationFrame); ajouts.forEach((a) => a.remove()); };
  }, []);

  return null;
}
