import Link from "next/link";
import ProjectExplorer from "@/components/ui/ProjectExplorer";
export default function ProjectsSection() {
  return <section id="projectos" className="container section">
    <div className="section-heading">
      <div><p className="eyebrow">Portfólio</p><h2>Projectos em destaque</h2></div>
      <Link href="/portfolio" className="text-link">Todos os projectos <span aria-hidden="true">↗</span></Link>
    </div>
    <ProjectExplorer compact />
  </section>;
}
