import { PERSONAL } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
export default function ContactSection() {
  return (
    <section id="contact" className="section contact-section">
      <SectionHeading
        number="06"
        command="./contact.sh"
        title="Let’s build something."
      />
      <p>
        Have an interesting problem, a project idea, or a game worth making?
        <br className="desktop-break" /> I’d like to hear about it.
      </p>
      <a href={`mailto:${PERSONAL.email}`} className="email-link">
        {PERSONAL.email}
        <span>↗</span>
      </a>
      <div className="contact-socials">
        <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
        <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>
        <a href={PERSONAL.itchio} target="_blank" rel="noopener noreferrer">
          itch.io ↗
        </a>
        <a href={PERSONAL.resume} download="Aksh_Aggarwal_Resume.pdf">
          Download résumé ↓
        </a>
      </div>
    </section>
  );
}
