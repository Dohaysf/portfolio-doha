
"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { projets } from "@/data/portfolio";

export default function Projets() {
  const [projetOuvert, setProjetOuvert] = useState<number | null>(null);

  return (
    <div className="projects-grid">
      {projets.map((projet, index) => {
        const estOuvert = projetOuvert === index;

        return (
          <article className="project-card" key={projet.nom}>
            <div className="project-image">
              <Image
                src={projet.image}
                alt={projet.nom}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="project-cover"
              />

              <span className="project-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="project-category">
                {projet.categorie}
              </span>
            </div>

            <div className="project-content">
              <h3>{projet.nom}</h3>
              <p>{projet.description}</p>

              <div className="project-technologies">
                {projet.techno.split(", ").map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <button
                type="button"
                className="project-toggle"
                onClick={() =>
                  setProjetOuvert(estOuvert ? null : index)
                }
                aria-expanded={estOuvert}
              >
                {estOuvert ? "Show less" : "Explore project"}
                <ChevronDown
                  size={18}
                  className={estOuvert ? "rotate-icon" : ""}
                />
              </button>

              {estOuvert && (
                <div className="project-details">
                  <div className="details-content">
                    <div>
                      <h4>Context</h4>
                      <p>{projet.contexte}</p>
                    </div>

                    <div>
                      <h4>Solution</h4>
                      <p>{projet.solution}</p>
                    </div>

                    <div>
                      <h4>Key features</h4>
                      <ul>
                        {projet.fonctionnalites.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {projet.galerie && projet.galerie.length > 0 && (
                    <div className="project-gallery">
                      {projet.galerie.map((image, imageIndex) => (
                        <div
                          className="gallery-image"
                          key={`${projet.nom}-${imageIndex}`}
                        >
                          <Image
                            src={image}
                            alt={`${projet.nom} screenshot ${imageIndex + 1}`}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="project-actions">
                {projet.lien && (
                  <a
                    href={projet.lien}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    Live project <ArrowUpRight size={17} />
                  </a>
                )}

                {projet.github && (
                  <a
                    href={projet.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <span aria-hidden="true">⌘</span> GitHub
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
