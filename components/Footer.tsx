
import { profil } from "@/data/portfolio";

import {
  ArrowUp,
  Mail,
} from "lucide-react";

function LinkedinLogo() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.06 18.34H5.1V9h2.96v9.34ZM6.58 7.72a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm11.76 10.62h-2.96v-4.55c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.18-1.75 2.41v4.63H9.15V9h2.84v1.28h.04c.4-.73 1.36-1.5 2.8-1.5 2.99 0 3.55 1.97 3.55 4.53v5.03Z" />
    </svg>
  );
}

function GithubLogo() {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.66 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.17-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.69.12 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <a href="#top" className="nav-logo">
          DY<span>.</span>
        </a>

        <p>Designed & developed by Doha Yousfi.</p>

        <p>
          Computer Engineering · Full-Stack Development
        </p>
      </div>

      <div className="footer-socials">
        <a href={`mailto:${profil.email}`} aria-label="Email">
          <Mail size={19} />
        </a>

        <a
          href={profil.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedinLogo />
        </a>

        <a
          href={profil.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <GithubLogo />
        </a>

        <a href="#top" aria-label="Back to top">
          <ArrowUp size={19} />
        </a>
      </div>

      <div className="footer-bottom">
  <span>
    © 2026 Doha Yousfi
  </span>

  <span>Built with Next.js & TypeScript</span>
</div>
    </footer>
  );
}
