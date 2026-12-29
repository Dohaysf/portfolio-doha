
import { competences } from "@/data/portfolio";
import {
  Code2,
  Server,
  Database,
  Wrench,
} from "lucide-react";

const icons = [
  Code2,
  Server,
  Database,
  Wrench,
];

export default function Skills() {
  return (
    <div className="skills-grid">
      {competences.map(([titre, liste], index) => {
        const Icon = icons[index % icons.length];

        const technologies = liste
          .split(",")
          .map((tech) => tech.trim())
          .filter(Boolean);

        return (
          <article
            className="skill-card apparait"
            key={titre}
            style={{
              animationDelay: `${index * 120}ms`,
            }}
          >
            <div className="skill-header">
              <div className="skill-icon">
                <Icon size={24} />
              </div>

              <span className="section-number">
                0{index + 1}
              </span>
            </div>

            <h3>{titre}</h3>

            <div className="tech-list">
              {technologies.map((tech) => (
                <span className="tech-badge" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
