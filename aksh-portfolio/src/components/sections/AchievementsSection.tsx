import { ACHIEVEMENTS, MEMBERSHIPS } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
export default function AchievementsSection() {
  return (
    <section id="achievements" className="section">
      <SectionHeading
        number="05"
        command="cat highlights.md"
        title="A few milestones"
      />
      <div className="awards">
        {ACHIEVEMENTS.map((a) => (
          <article className="award" key={a.title}>
            <div className="award-position">
              {a.result}
              <span>{a.label}</span>
            </div>
            <div>
              <h3>
                {a.href ? (
                  <a href={a.href} target="_blank" rel="noopener noreferrer">
                    {a.title} ↗
                  </a>
                ) : (
                  a.title
                )}
              </h3>
              <p>{a.detail}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="ranks">
        <span>
          JEE Advanced <strong>AIR 7,581</strong>
        </span>
        <span>
          JEE Mains <strong>AIR 6,762</strong>
        </span>
      </div>
      <div className="community">
        <span className="code-comment">{"// good company"}</span>
        {MEMBERSHIPS.map((m) => (
          <div className="community-row" key={m.name}>
            <div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
            <span>Sep 2025 — present</span>
          </div>
        ))}
      </div>
    </section>
  );
}
