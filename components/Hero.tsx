
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { profil } from "@/data/portfolio";

export default function Hero() {
  return (
    <header id="top" className="hero">
      <div className="hero-content apparait">
        <p className="hero-label">
          Computer Engineering · Full-Stack Development
        </p>

        <h1>
          Hello, I'm
          <span>{profil.nom}.</span>
        </h1>

        <p className="hero-description">
          {profil.resume}
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary">
            Explore my work <ArrowUpRight size={18} />
          </a>

          <a href={profil.cv} target="_blank" rel="noopener noreferrer"
            className="btn-secondary">
            <Download size={17} /> Download my CV
          </a>
        </div>

        <div className="hero-status">
          <span className="status-dot" />
          Open to professional opportunities
        </div>
      </div>

      <div className="hero-profile apparait">
        <div className="hero-photo">
          <Image
            src={profil.photo}
            alt="Portrait of Doha Yousfi"
            fill
            priority
            sizes="(max-width: 850px) 80vw, 400px"
            className="profile-image"
          />
        </div>

        <div className="hero-photo-caption">
          <span>DOHA YOUSFI</span>
          <span>Computer Engineer</span>
        </div>

        <div className="hero-decoration">DY.</div>
      </div>
    </header>
  );
}
