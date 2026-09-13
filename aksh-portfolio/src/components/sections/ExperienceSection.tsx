import { EXPERIENCE } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <SectionHeading
        number="02"
        command="cat experience.log"
        title="In the field"
      />
      <article className="experience-row">
        <div className="experience-date">
          <span className="status-dot" />
          {EXPERIENCE.date}
          <span className="muted">INTERNSHIP</span>
        </div>
        <div>
          <h3>{EXPERIENCE.role}</h3>
          <p className="company">{EXPERIENCE.company}</p>
          <ul className="experience-points">
            {EXPERIENCE.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="tags">
            {EXPERIENCE.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
