"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare, faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import type { ProjectCardProps } from "@/types";

export function ProjectCard({ project: p, index: i, onInspectArchitecture }: ProjectCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-150, 150], [5, -5]);
  const rotateY = useTransform(mouseX, [-150, 150], [-5, 5]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay: Math.min(i, 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mouseX.set(e.clientX - r.left - r.width / 2); mouseY.set(e.clientY - r.top - r.height / 2); }}
      onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="group relative h-full"
    >
      <div className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-br ${p.color} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60`} />
      <div className="relative overflow-hidden rounded-2xl glass-strong h-full flex flex-col border border-white/5 group-hover:border-white/10 transition-colors">
        <div className="relative h-52 overflow-hidden">
          <Image src={p.image} alt={p.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/50 to-transparent" />
          <div className={`absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${p.color} shadow-lg`}>
            <p.icon className="h-5 w-5 text-[#0B0F19]" />
          </div>
          <div className="absolute top-3 left-3 rounded-lg border border-[#00F5FF]/30 bg-[#0B0F19]/80 px-2.5 py-1 font-mono text-[10px] text-[#00F5FF] backdrop-blur-sm">{p.date}</div>
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
            {p.categories.map((category) => (<span key={category} className="rounded-full border border-white/20 bg-[#0B0F19]/85 px-2.5 py-1 font-mono text-[10px] text-white/90 backdrop-blur-sm">{category}</span>))}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-bold text-white leading-snug">{p.title}</h3>
          <p className="mt-2 font-mono text-xs text-cyan-100/75 leading-relaxed">{p.desc}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (<span key={s} className="rounded-lg border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 px-2 py-0.5 font-mono text-[10px] text-purple-300">{s}</span>))}
          </div>
          <ul className="mt-4 space-y-2 font-mono text-[11px] text-cyan-100/75 leading-relaxed">
            {p.features.map((f) => (<li key={f} className="flex items-start gap-2"><span className={`mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r ${p.color} flex-shrink-0`} /><span>{f}</span></li>))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            {p.live !== "#" && (
              <Button asChild size="sm" className="flex-1 bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6] text-[#0B0F19] font-semibold">
                <a href={p.live} target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faArrowUpRightFromSquare} className="mr-1.5 h-3 w-3" /> Live</a>
              </Button>
            )}
            {p.architecture && onInspectArchitecture && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => onInspectArchitecture(p)}
                className="flex-1 border-[#00F5FF]/30 bg-[#00F5FF]/8 text-cyan-100 hover:bg-[#00F5FF]/15 hover:border-[#00F5FF]/60 hover:text-[#00F5FF]"
              >
                <FontAwesomeIcon icon={faLayerGroup} className="mr-1.5 h-3 w-3" /> Architecture
              </Button>
            )}
            <Button asChild size="sm" variant="outline" className="flex-1 border-[#EC4899]/30 bg-[#EC4899]/10 text-white hover:bg-[#EC4899]/20 hover:border-[#EC4899]/60">
              <a href={p.github} target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faGithub} className="mr-1.5 h-3.5 w-3.5" /> Source</a>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
