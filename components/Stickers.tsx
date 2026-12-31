"use client";
import type { PointerEvent } from "react";

const items = ["React", "Spring Boot", "LLM", "Node.js", "RAG", "Docker"];

function drag(e: PointerEvent<HTMLSpanElement>) {
  if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
  const s = e.currentTarget.style;
  s.setProperty("--dx", (parseFloat(s.getPropertyValue("--dx")) || 0) + e.movementX + "px");
  s.setProperty("--dy", (parseFloat(s.getPropertyValue("--dy")) || 0) + e.movementY + "px");
}

export default function Stickers() {
  return (<>{items.map((t, i) => (
    <span key={t} className={`sticker s${i}`} onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={drag}>{t}</span>
  ))}</>);
}
