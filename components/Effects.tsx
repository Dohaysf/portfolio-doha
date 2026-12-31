"use client";
import { useEffect } from "react";

export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -60px" });
    document.querySelectorAll(".rv").forEach((el) => { el.classList.add("hide"); io.observe(el); });
    const scroll = () => root.style.setProperty("--p", String(window.scrollY / Math.max(1, root.scrollHeight - window.innerHeight)));
    const move = (e: PointerEvent) => {
      root.style.setProperty("--x", e.clientX + "px");
      root.style.setProperty("--y", e.clientY + "px");
    };
    const cards = document.querySelectorAll<HTMLElement>(".art, .frame");
    const tilt = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement, r = el.getBoundingClientRect();
      el.style.transform = `perspective(700px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 16}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 16}deg)`;
    };
    const reset = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ""; };
    cards.forEach((c) => { c.addEventListener("pointermove", tilt); c.addEventListener("pointerleave", reset); });
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointermove", move);
    return () => { io.disconnect(); cards.forEach((c) => { c.removeEventListener("pointermove", tilt); c.removeEventListener("pointerleave", reset); }); window.removeEventListener("scroll", scroll); window.removeEventListener("pointermove", move); };
  }, []);
  return (<><div className="progress" /><div className="glow" /></>);
}
