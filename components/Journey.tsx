"use client";
import { useEffect, useRef } from "react";
import { parcours } from "@/data/portfolio";

export default function Journey() {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const move = () => {
      const el = list.current;
      if (!el) return;
      const line = window.innerHeight * 0.7;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--f", String(Math.min(1, Math.max(0, (line - r.top) / r.height))));
      Array.from(el.children).forEach((li) => li.classList.toggle("lit", li.getBoundingClientRect().top < line));
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    return () => window.removeEventListener("scroll", move);
  }, []);
  return (
    <ol className="path" ref={list}>
      {parcours.map(([date, text]) => <li key={date}><time>{date}</time><p>{text}</p></li>)}
    </ol>
  );
}
