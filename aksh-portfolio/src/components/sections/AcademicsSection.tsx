import { EDUCATION } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
export default function AcademicsSection() {
  return (
    <section id="academics" className="section">
      <SectionHeading
        number="04"
        command="cat education.md"
        title="The foundations"
      />
      <div>
        {EDUCATION.map((e) => (
          <article key={e.degree} className="education-row">
            <span className="education-date">{e.date}</span>
            <div>
              <h3>{e.institution}</h3>
              <p>{e.degree}</p>
            </div>
            <div className="education-score">
              <strong>{e.result}</strong>
              <span>{e.unit}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
