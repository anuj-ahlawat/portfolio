import { ProjectCard } from "@/components/cards/project-card";
import { SectionHeader } from "@/components/common/section-header";
import { PROJECTS } from "@/constants/projects";

export function Projects() {
  return (
    <section id="projects" className="relative py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          tag="PROJECTS.DIR"
          title={
            <>
              &gt; <span className="neon-text">featured builds</span>
            </>
          }
          sub="Selected projects spanning AI security, full-stack and threat analysis."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
