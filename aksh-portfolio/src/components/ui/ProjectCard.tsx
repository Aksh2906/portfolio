import type { Project } from "@/lib/data";
function Diagram({ type }: { type: Project["diagram"] }) {
  if (type === "retrieval")
    return (
      <div className="flow-diagram" aria-hidden="true">
        <span>query</span>
        <i>→</i>
        <span className="flow-focus">retrieve</span>
        <i>→</i>
        <span>ground</span>
        <i>→</i>
        <span>reply</span>
      </div>
    );
  if (type === "audio")
    return (
      <div className="audio-diagram" aria-hidden="true">
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="wave">
            <small>{["mix", "a", "b", "c"][row]}</small>
            {Array.from({ length: 45 }, (_, i) => (
              <i
                key={i}
                style={{
                  height: `${4 + Math.abs(Math.sin(i * 1.8 + row * 3) * Math.sin(i * 0.22 + row)) * (row === 0 ? 28 : 18)}px`,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    );
  if (type === "gesture")
    return (
      <svg
        className="gesture-diagram"
        viewBox="0 0 300 100"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1.2">
          <path d="M145 85L113 60L99 44L93 31M145 85L128 48L122 25L119 12M145 85L148 43L149 20L150 6M145 85L166 48L174 26L177 16M145 85L181 61L192 44L201 36M113 60L128 48L148 43L166 48L181 61" />
          {[
            [145, 85],
            [113, 60],
            [99, 44],
            [93, 31],
            [128, 48],
            [122, 25],
            [119, 12],
            [148, 43],
            [149, 20],
            [150, 6],
            [166, 48],
            [174, 26],
            [177, 16],
            [181, 61],
            [192, 44],
            [201, 36],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.7" fill="var(--surface)" />
          ))}
        </g>
        <text x="20" y="54">
          21 landmarks
        </text>
        <text x="218" y="54">
          → gesture
        </text>
      </svg>
    );
  return (
    <svg
      className="parking-diagram"
      viewBox="0 0 300 100"
      fill="none"
      aria-hidden="true"
    >
      <path d="M0 75H300M0 26H300" stroke="var(--border)" />
      <path d="M175 5V95" stroke="currentColor" strokeDasharray="4 5" />
      <rect x="88" y="36" width="62" height="29" rx="4" stroke="currentColor" />
      <rect
        x="81"
        y="29"
        width="76"
        height="43"
        stroke="currentColor"
        strokeDasharray="3 3"
      />
      <path d="M196 51h35m-6-5 6 5-6 5" stroke="currentColor" />
      <text x="82" y="20">
        vehicle
      </text>
      <text x="190" y="90">
        entry +1
      </text>
    </svg>
  );
}
export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="project-card">
      <div className="project-meta">
        <span>{project.category}</span>
        <span>0{index + 1}</span>
      </div>
      <div className="project-visual">
        <Diagram type={project.diagram} />
      </div>
      <div className="project-content">
        <h3>
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            {project.title}
            <span aria-hidden="true">↗</span>
          </a>
        </h3>
        <p className="project-description">{project.description}</p>
        <p className="project-detail">{project.whatIDid}</p>
        <div className="project-metric">
          <strong>{project.metric}</strong>
          <span>{project.metricLabel}</span>
        </div>
        <div className="project-bottom">
          <div className="tags">
            {project.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source on GitHub`}
            className="source-link"
          >
            source ↗
          </a>
        </div>
      </div>
    </article>
  );
}
