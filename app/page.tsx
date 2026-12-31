import { presentations, legendes } from "@/data/details";
import About from "@/components/About";
import Journey from "@/components/Journey";
import Effects from "@/components/Effects";
import { profil, projets, competences } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Effects />
      <nav className="dock">
        <a href="#top">Home</a><a href="#about">About</a><a href="#work">Work</a><a href="#skills">Skills</a><a href="#journey">Journey</a><a href="#contact">Contact</a>
      </nav>

      <header className="hero" id="top">
        <div>
          <p className="hello">Hello, I’m <strong>{profil.nom}</strong></p>
          <h1>I build <span className="swap"><span><i>web apps</i><i>AI assistants</i><i>REST APIs</i><i>web apps</i></span></span></h1>
          <p className="lead">{profil.resume}</p>
          <p><a className="btn" href="#work">Explore my work</a><a className="btn line" href={profil.cv} download>Download CV</a></p>
        </div>
        <div className="stage">
          <div className="frame"><img src={profil.photo} alt={profil.nom} /></div>
          <pre className="code" aria-hidden="true">{["const engineer = {", '  role: "Full-Stack",', '  focus: "AI",', "};"].map((l) => <code key={l}>{l}</code>)}</pre>
        </div>
        <a className="down" href="#work" aria-label="Scroll to projects">↓</a>
      </header>

      <main>
        <About />
        <section id="work">
          <h2 className="rv">Selected work</h2>
          {projets.map((p, i) => (
            <article className="proj" key={p.titre} style={{ top: 80 + i * 14 }}>
              <div className="art">
                {p.image.endsWith(".svg") ? <b>{p.titre.split(" ").map((m) => m[0]).join("")}</b> : <img src={p.image} alt={p.titre} />}
              </div>
              <div>
                <p className="cat">{p.categorie}</p>
                <h3>{p.titre}</h3>
                <p>{p.description}</p>
                <ul className="tags">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
                <details>
                  <summary>Discover the project</summary>
                  <p>{presentations[p.titre]}</p>
                  <p>{p.contexte} {p.solution}</p>
                  <ul>{p.fonctionnalites.map((f) => <li key={f}>{f}</li>)}</ul>
                  {p.galerie?.map((g) => (
                    <figure key={g}>
                      <a href={g} target="_blank" rel="noreferrer"><img src={g} alt={legendes[g] ?? `${p.titre} screenshot`} /></a>
                      {legendes[g] && <figcaption>{legendes[g]}</figcaption>}
                    </figure>
                  ))}
                </details>
                <p className="links">
                  {p.lien && <a href={p.lien} target="_blank" rel="noreferrer">Live demo</a>}
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer">Source code</a>}
                </p>
              </div>
            </article>
          ))}
        </section>

        <section id="skills">
          <h2 className="rv">What I work with</h2>
          <div className="panels">
            {competences.map(([k, v]) => (
              <div className="panel" key={k} tabIndex={0}>
                <h3>{k}</h3>
                <ul>{v.split(", ").map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="journey">
          <h2 className="rv">My journey</h2>
          <Journey />
        </section>
      </main>

      <footer id="contact">
        <h2 className="rv">Have a project in mind?</h2>
        <p>Let’s talk about it.</p>
        <div className="tiles">
          {[["Email", profil.email, `mailto:${profil.email}`], ["LinkedIn", "Connect with me", profil.linkedin], ["GitHub", "See my code", profil.github], ["Phone", profil.telephone, `tel:${profil.telephone}`]].map(([k, v, h]) => (
            <a className="tile rv" key={k} href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              <strong>{k}</strong><span>{v}</span><em aria-hidden="true">↗</em>
            </a>
          ))}
        </div>
        <p className="end">© {new Date().getFullYear()} {profil.nom} · <a href="#top">Back to top ↑</a></p>
      </footer>
    </>
  );
}
