import Liste from "@/components/Liste";
import Projets from "@/components/Projets";
import Section from "@/components/Section";
import { competences, parcours, profil } from "@/data/portfolio";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-5">
      <nav className="flex flex-wrap gap-6 py-5 text-accent underline underline-offset-4">
        <a href="#projets">Projets</a>
        <a href="#parcours">Parcours</a>
        <a href="#competences">Compétences</a>
        <a href="#contact">Contact</a>
      </nav>
      <header className="pt-12 pb-16">
        <h1 className="text-[clamp(2.8rem,10vw,6.5rem)] font-bold leading-none tracking-tight">
          {profil.nom}
          <span className="block w-fit bg-[linear-gradient(transparent_62%,var(--mark)_62%)]">{profil.titre}</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg">{profil.resume}</p>
      </header>
      <Section id="projets" titre="Projets"><Projets /></Section>
      <Section id="parcours" titre="Expérience et formation"><Liste lignes={parcours} /></Section>
      <Section id="competences" titre="Compétences"><Liste lignes={competences} /></Section>
      <Section id="contact" titre="Contact">
        <div className="flex flex-col gap-2 text-accent underline">
          <a href={`mailto:${profil.email}`}>{profil.email}</a>
          <a href={profil.github}>GitHub</a>
          <a href={profil.linkedin}>LinkedIn</a>
        </div>
      </Section>
    </main>
  );
}
