import { CURRENT_ROLE, EXPERIENCE } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <SectionHeading
        number="02"
        command="cat experience.log"
        title="Experience"
      />
      {EXPERIENCE.map((job) => (
        <article className="experience-row" key={job.company}>
          <div className="experience-date">
            <span
              className={
                job === CURRENT_ROLE ? "status-dot" : "status-dot past"
              }
            />
            {job.date}
          </div>
          <div>
            <h3>{job.role}</h3>
            <p className="company">{job.company}</p>
            <ul className="experience-points">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="tags">
              {job.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
