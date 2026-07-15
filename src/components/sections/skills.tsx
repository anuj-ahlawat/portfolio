import { SkillCard } from "@/components/cards/skill-card";
import { SectionHeader } from "@/components/common/section-header";
import { SKILL_GROUPS } from "@/constants/skills";

export function Skills() {
  return (
    <section id="skills" className="relative py-24 px-4">
      <div className="absolute inset-0 cyber-grid opacity-30" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeader
          tag="STACK.JSON"
          title={
            <>
              &lt;<span className="neon-text">Tech Arsenal</span>/&gt;
            </>
          }
          sub="From offensive security to ML pipelines — full-spectrum engineering."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((g, i) => (
            <SkillCard key={g.title} group={g} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
