import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";

import { BrandLogo } from "@/components/common/brand-logo";
import { PROFILE } from "@/constants/profile";
import { NAV_ITEMS } from "@/constants/navigation";

export function Footer() {
  return (
    <footer id="footer" className="relative border-t border-[#00F5FF]/10 px-4 pt-10 pb-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          <a
            href="#home"
            className="group flex items-center rounded-xl px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
            aria-label="Anuj Ahlawat — Back to top"
          >
            <BrandLogo />
          </a>
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs text-cyan-100/55">
            <a href="#home" className="hover:text-[#00F5FF] transition-colors">Home</a>
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-[#00F5FF] transition-colors">
                {item.label.replace("/", "")}
              </a>
            ))}
            <a href="#resume" className="hover:text-[#00F5FF] transition-colors">Resume</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg glass text-cyan-100/60 hover:text-[#00F5FF] hover:border-[#00F5FF]/40 transition-all" aria-label="GitHub">
              <FontAwesomeIcon icon={faGithub} className="h-4 w-4" />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg glass text-cyan-100/60 hover:text-[#00F5FF] hover:border-[#00F5FF]/40 transition-all" aria-label="LinkedIn">
              <FontAwesomeIcon icon={faLinkedin} className="h-4 w-4" />
            </a>
            <a href={`mailto:${PROFILE.email}`} className="flex h-9 w-9 items-center justify-center rounded-lg glass text-cyan-100/60 hover:text-[#00F5FF] hover:border-[#00F5FF]/40 transition-all" aria-label="Email">
              <FontAwesomeIcon icon={faEnvelope} className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="my-6 h-px bg-gradient-to-r from-transparent via-[#00F5FF]/20 to-transparent" />
        <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row">
          <p className="font-mono text-xs text-cyan-100/50">Made by <span className="text-[#00F5FF]">Anuj Ahlawat</span></p>
          <p suppressHydrationWarning className="font-mono text-xs text-cyan-100/40">© {new Date().getFullYear()} All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
