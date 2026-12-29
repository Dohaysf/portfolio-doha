
import {
  GraduationCap,
  BriefcaseBusiness,
  CalendarDays,
} from "lucide-react";

import { parcours } from "@/data/portfolio";

export default function Experience() {
  return (
    <div className="experience-list">
      {parcours.map(([date, description], index) => {
        const isStudy = index === 0;
        const Icon = isStudy
          ? GraduationCap
          : BriefcaseBusiness;

        return (
          <article
            className="experience-item apparait"
            key={`${date}-${index}`}
          >
            <div className="experience-marker">
              <Icon size={21} />
            </div>

            <div className="experience-content">
              <div className="flex items-center gap-2">
                <CalendarDays size={15} />
                <span className="section-number">
                  {isStudy ? "EDUCATION" : "PROFESSIONAL EXPERIENCE"}
                </span>
              </div>

              <h3>{date}</h3>

              <p>{description}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
