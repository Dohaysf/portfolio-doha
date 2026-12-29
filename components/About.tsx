
import {
  Code2,
  Lightbulb,
  Layers3,
  GraduationCap,
  Target,
} from "lucide-react";

const points = [
  {
    icon: Code2,
    titre: "Full-Stack Development",
    description:
      "Designing and developing complete web applications, from frontend interfaces to backend services.",
  },
  {
    icon: Lightbulb,
    titre: "Creative Thinking",
    description:
      "Exploring innovative ideas and transforming them into practical digital solutions.",
  },
  {
    icon: Layers3,
    titre: "Software Engineering",
    description:
      "Building structured, maintainable and scalable applications.",
  },
  {
    icon: GraduationCap,
    titre: "Continuous Learning",
    description:
      "Discovering new technologies and continuously improving my technical skills.",
  },
  {
    icon: Target,
    titre: "Problem Solving",
    description:
      "Analyzing challenges and developing efficient solutions.",
  },
];

export default function About() {
  return (
    <div className="about-layout">
      <div className="about-intro">
        <span className="section-number">WHO I AM</span>

        <h3 className="about-heading">
          Engineering with
          <span> curiosity & creativity.</span>
        </h3>

        <p className="text-muted leading-8">
          I am a Computer Engineering student at ENSAO,
          passionate about software engineering,
          full-stack development and digital innovation.
        </p>

        <p className="mt-5 text-muted leading-8">
          Through my academic and professional projects,
          I have gained experience in designing web
          applications, developing backend systems and
          working with different technologies.
          I enjoy learning, solving technical problems
          and creating useful digital experiences.
        </p>

        <a
          href="/cv/Doha-Yousfi-CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary mt-7 inline-flex"
        >
          Download my CV ↗
        </a>
      </div>

      <div className="about-points">
        {points.map((point, index) => {
          const Icon = point.icon;

          return (
            <article
              key={point.titre}
              className="about-point apparait"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="about-icon">
                <Icon size={23} />
              </div>

              <h3>{point.titre}</h3>

              <p>{point.description}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
