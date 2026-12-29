
import type { ReactNode } from "react";

export default function Section({
  id,
  titre,
  children,
}: {
  id: string;
  titre: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="portfolio-section"
    >
      <div className="section-heading">
        <span className="section-line" />

        <h2>{titre}</h2>
      </div>

      <div className="section-body">
        {children}
      </div>
    </section>
  );
}
