import { projets } from "@/data/portfolio";

export default function Projets() {
  return projets.map((p, i) => (
    <details key={p.nom} open={i === 0} className="border-b border-line py-4">
      <summary className="cursor-pointer text-2xl font-bold hover:text-accent">{p.nom}</summary>
      <p className="mt-3 max-w-xl">{p.description}</p>
      <p className="mt-2 max-w-xl text-sm">{p.techno}</p>
      {p.lien && <a href={p.lien} className="mt-2 inline-block text-accent underline">Voir le site</a>}
    </details>
  ));
}
