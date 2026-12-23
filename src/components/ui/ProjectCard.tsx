import Link from "next/link";
import { Project } from "@/lib/data";
import ProjectArtwork from "./ProjectArtwork";
export default function ProjectCard({
  project,
  eager = false,
  headingLevel = "h3",
}: {
  project: Project;
  eager?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className={`project-card accent-${project.accent}`}>
      <a
        className="project-visual project-visual-image"
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Explorar ${project.title} (abre noutro separador)`}
      >
        <ProjectArtwork project={project} eager={eager} />
        <span className="project-image-caption">
          {project.image.caption}<span aria-hidden="true">↗</span>
        </span>
      </a>
      <div className="project-info">
        <p className="project-category">{project.category}</p>
        <Heading className="project-title">
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            {project.title}
            <span aria-hidden="true">↗</span>
          </a>
        </Heading>
        <p className="project-status">{project.status || "Projecto próprio · Consulte o estado no repositório"}</p>
        <p className="project-description">{project.desc}</p>
        {project.caseStudy && <Link className="text-link case-link" href={`/portfolio/${project.caseStudy}`}>Ver projecto e demonstração ↗</Link>}
        <div className="tag-list">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
