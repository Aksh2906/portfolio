import { SKILLS, CERTIFICATIONS } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <SectionHeading
        number="03"
        command="cat stack.json"
        title="Tools of the trade"
      />
      <div className="skill-table">
        {SKILLS.map((group, i) => (
          <div className="skill-row" key={group.group}>
            <span className="line-no">0{i + 1}</span>
            <h3>{group.group}</h3>
            <p>
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </p>
          </div>
        ))}
      </div>
      <div className="certifications">
        <span className="code-comment">{"// continued learning"}</span>
        {CERTIFICATIONS.map((c) => (
          <a
            key={c.title}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.title}
            <span>Coursera ↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
