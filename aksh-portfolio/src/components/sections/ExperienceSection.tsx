import Image from "next/image";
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
            {"certificate" in job && job.certificate && (
              <a
                className="internship-certificate"
                href={job.certificate.pdf}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={job.certificate.preview}
                  alt=""
                  width={360}
                  height={255}
                  unoptimized
                />
                <span>
                  <strong>Internship completion certificate</strong>
                  <span>Issued {job.certificate.issued}</span>
                  <span className="accent">View PDF ↗</span>
                </span>
              </a>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
