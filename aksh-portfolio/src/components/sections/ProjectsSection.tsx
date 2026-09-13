import { PROJECTS, PERSONAL } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
export default function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <SectionHeading
        number="01"
        command="ls ./projects"
        title="Selected work"
      />
      <div className="project-grid">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
      <a
        className="section-end-link"
        href={PERSONAL.github}
        target="_blank"
        rel="noopener noreferrer"
      >
        More experiments on GitHub <span>↗</span>
      </a>
    </section>
  );
}
