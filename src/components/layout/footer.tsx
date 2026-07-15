import { GitBranch as Github, Globe as Linkedin, Mail, Sparkles } from "lucide-react";

import { PROFILE } from "@/constants/profile";

export function Footer() {
  return (
    <footer className="relative border-t border-[#00F5FF]/10 px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 font-mono text-xs text-cyan-100/70">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-[#00F5FF] to-[#8B5CF6]">
            <span className="text-[10px] font-bold text-[#0B0F19]">AA</span>
          </div>
          <span>
            © {new Date().getFullYear()} Anuj Ahlawat. crafted with{" "}
            <Sparkles className="inline h-3 w-3 text-[#00F5FF]" /> & caffeine.
          </span>
        </div>
        <div className="flex items-center gap-4 text-cyan-100/70">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#00F5FF]"
          >
            <Github size={18} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#00F5FF]"
          >
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${PROFILE.email}`} className="hover:text-[#00F5FF]">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
