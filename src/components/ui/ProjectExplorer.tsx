"use client";
import { useState } from "react";
import { categories, Category, projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";
// Only the portfolio page shows cards near the top, so only there are the first two images loaded eagerly.
export default function ProjectExplorer({ compact = false }: { compact?: boolean }) {
  const [category, setCategory] = useState<Category>("Todos");
  const filtered = projects.filter(
    (project) => category === "Todos" || project.category === category,
  );
  const visible = compact && category === "Todos"
    ? filtered.filter(project => project.featured)
    : filtered;
  return (
    <div>
      <div
        className="project-filters"
        role="group"
        aria-label="Filtrar projectos por área"
      >
        {categories.map((item) => (
          <button
            key={item}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {compact && item === "Todos" ? "Destaques" : item}
            {!compact && <span>
              {item === "Todos"
                ? projects.length
                : projects.filter((p) => p.category === item).length}
            </span>}
          </button>
        ))}
      </div>
      <p className="result-count" role="status">
        {visible.length} projectos ·{" "}
        {category === "Todos" ? "Todas as áreas" : category}
      </p>
      <div className="projects-grid portfolio-grid">
        {visible.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            eager={!compact && i < 2}
            headingLevel={compact ? "h3" : "h2"}
          />
        ))}
      </div>
    </div>
  );
}
