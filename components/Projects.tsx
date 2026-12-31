"use client";
import { useState } from "react";
import { projets, type Projet } from "@/data/portfolio";

function Card({ p, big }: { p: Projet; big: boolean }) {
  const placeholder = p.image.endsWith(".svg");
  return (
    <article className={big ? "card big" : "card"}>
      <div className="cover">
        {placeholder ? <span>{p.titre}</span> : <img src={p.image} alt={p.titre} />}
      </div>
      <div className="card-body">
        <p className="cat">{p.categorie}</p>
        <h3>{p.titre}</h3>
        <p>{p.description}</p>
        <ul className="tags">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
        <details>
          <summary>View details</summary>
          <p>{p.contexte}</p>
          <p>{p.solution}</p>
          <ul>{p.fonctionnalites.map((f) => <li key={f}>{f}</li>)}</ul>
          {p.galerie?.map((g) => <img key={g} src={g} alt={`${p.titre} screenshot`} />)}
        </details>
        <p className="links">
          {p.lien && <a href={p.lien} target="_blank" rel="noreferrer">Live demo</a>}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer">Source code</a>}
        </p>
      </div>
    </article>
  );
}

export default function Projects() {
  const filters = ["All", "React", "Node.js", "Spring Boot", "Java", "PHP"];
  const [f, setF] = useState("All");
  const list = projets.filter((p) => f === "All" || p.technologies.includes(f));
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by technology">
        {filters.map((x) => (
          <button key={x} aria-pressed={f === x} onClick={() => setF(x)}>{x}</button>
        ))}
      </div>
      <div className="grid">
        {list.map((p) => <Card key={p.titre} p={p} big={f === "All" && p.titre === "MedAssist"} />)}
      </div>
    </>
  );
}
