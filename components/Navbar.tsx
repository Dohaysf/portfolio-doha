
import { profil } from "@/data/portfolio";

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#top" className="nav-logo">
        DY<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#journey">Journey</a>
        <a href="#contact">Contact ↗</a>
      </div>
    </nav>
  );
}
