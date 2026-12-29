
import { profil } from "@/data/portfolio";

import {
  Mail,
  Phone,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

// Logo LinkedIn
function LinkedinLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.06 18.34H5.1V9h2.96v9.34ZM6.58 7.72a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm11.76 10.62h-2.96v-4.55c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.18-1.75 2.41v4.63H9.15V9h2.84v1.28h.04c.4-.73 1.36-1.5 2.8-1.5 2.99 0 3.55 1.97 3.55 4.53v5.03Z" />
    </svg>
  );
}

// Logo GitHub
function GithubLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.66 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.17-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.69.12 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

export default function Contact() {
  const whatsappNumber = profil.telephone.replace(/\D/g, "");

  const contacts = [
    {
      titre: "Email",
      valeur: profil.email,
      lien: `mailto:${profil.email}`,
      icon: Mail,
    },
    {
      titre: "Phone",
      valeur: profil.telephone,
      lien: `tel:${profil.telephone}`,
      icon: Phone,
    },
    {
      titre: "WhatsApp",
      valeur: "Let's chat",
      lien: `https://wa.me/${whatsappNumber}`,
      icon: MessageCircle,
    },
  ];

  return (
    <div className="contact-section">
      <span className="section-number">GET IN TOUCH</span>

      <h2 className="mt-4 font-black text-forest">
        Let's build something great.
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-muted">
        Interested in collaborating or discussing
        a professional opportunity? Feel free
        to contact me.
      </p>

      <div className="contact-links">
        {contacts.map((contact) => {
          const Icon = contact.icon;

          return (
            <a
              key={contact.titre}
              href={contact.lien}
              className="contact-item"
            >
              <Icon size={21} />

              <span>
                <strong>{contact.titre}</strong>
                <small className="block text-muted">
                  {contact.valeur}
                </small>
              </span>

              <ArrowUpRight size={17} />
            </a>
          );
        })}

        <a
          href={profil.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-item"
        >
          <LinkedinLogo />

          <span>
            <strong>LinkedIn</strong>
            <small className="block text-muted">
              Connect with me
            </small>
          </span>

          <ArrowUpRight size={17} />
        </a>

        <a
          href={profil.github}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-item"
        >
          <GithubLogo />

          <span>
            <strong>GitHub</strong>
            <small className="block text-muted">
              Explore my repositories
            </small>
          </span>

          <ArrowUpRight size={17} />
        </a>
      </div>

      <p className="mt-8 text-sm text-muted">
        Morocco · Open to professional opportunities
      </p>
    </div>
  );
}
