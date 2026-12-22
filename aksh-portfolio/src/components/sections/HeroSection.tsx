import { CURRENT_ROLES, PERSONAL } from "@/lib/data";
import Terminal from "@/components/ui/Terminal";
export default function HeroSection() {
  return (
    <section id="about" className="hero">
      <div className="hero-topline">
        <span>
          <span className="status-dot" /> HELLO, WORLD.
        </span>
        <span>PORTFOLIO / 2026</span>
      </div>
      <div className="hero-grid">
        <div>
          <p className="command-label">
            <span className="accent">~ $</span> whoami
          </p>
          <h1>
            Aksh
            <br />
            <span>Aggarwal.</span>
            <span className="cursor" aria-hidden="true">
              _
            </span>
          </h1>
          <p className="hero-role">
            <a href="#experience">
              {CURRENT_ROLES.map((job) => (
                <span key={job.company}>
                  {job.role} @ {job.shortName} <span className="accent">↘</span>
                  <br />
                </span>
              ))}
            </a>
          </p>
          <p className="hero-description">{PERSONAL.tagline}</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore my work <span>↘</span>
            </a>
            <a
              className="button-text"
              href={PERSONAL.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              View résumé <span>↗</span>
            </a>
          </div>
        </div>
        <div className="profile-terminal">
          <div className="window-bar">
            <span className="window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>aksh.yml</span>
            <span>UTF-8</span>
          </div>
          <div className="profile-code">
            <p>
              <span className="line-no">01</span>
              <span className="code-comment"># a little context</span>
            </p>
            <p>
              <span className="line-no">02</span>
              <span className="accent">name:</span> Aksh Aggarwal
            </p>
            <p>
              <span className="line-no">03</span>
              <span className="accent">based_in:</span> New Delhi
            </p>
            <p>
              <span className="line-no">04</span>
              <span className="accent">focus:</span>
            </p>
            <p>
              <span className="line-no">05</span> - multimodal learning
            </p>
            <p>
              <span className="line-no">06</span> - computer vision
            </p>
            <p>
              <span className="line-no">07</span> - backend engineering
            </p>
            <p>
              <span className="line-no">08</span>
              <span className="accent">education:</span> DTU ’29
            </p>
            <p>
              <span className="line-no">09</span>
              <span className="accent">approach:</span> learn by building
            </p>
          </div>
          <div className="profile-bottom">
            <span className="status-dot" /> curious by default<span>↵</span>
          </div>
        </div>
      </div>
      <Terminal />
    </section>
  );
}
