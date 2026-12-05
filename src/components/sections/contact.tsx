"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
  faPhone,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { useState } from "react";
import { toast } from "sonner";

import { SectionHeader } from "@/components/common/section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PROFILE } from "@/constants/profile";
import { submitContactForm } from "@/services/contact.service";
import type { ContactFormData } from "@/types";

const SOCIALS: { icon: IconDefinition; label: string; value: string; href: string }[] = [
  { icon: faEnvelope,  label: "Email",    value: PROFILE.email,    href: `mailto:${PROFILE.email}` },
  { icon: faPhone,     label: "Phone",    value: PROFILE.phone,    href: "tel:+918743852428" },
  { icon: faGithub,    label: "GitHub",   value: "@anuj-ahlawat",  href: PROFILE.github },
  { icon: faLinkedin,  label: "LinkedIn", value: "@anujahlawat07", href: PROFILE.linkedin },
  { icon: faLocationDot, label: "Location", value: PROFILE.location, href: "#" },
];

const INITIAL_FORM: ContactFormData = { name: "", email: "", subject: "", message: "" };

export function Contact() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) { toast.error("All fields required"); return; }
    setLoading(true);
    try {
      const data = await submitContactForm(form);
      if (data.ok) { toast.success("Opening your email client to send message..."); setForm(INITIAL_FORM); }
      else { toast.error(data.error || "Failed to send"); }
    } catch { toast.error("Network error."); }
    finally { setLoading(false); }
  };

  return (
    <section id="contact" className="relative py-28 px-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 cyber-grid opacity-15" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-80 w-[600px] rounded-full bg-[#EC4899]/8 blur-[120px]" />
      <div className="mx-auto max-w-5xl relative">
        <SectionHeader tag="Contact" title={<>Get In <span className="neon-text">Touch</span></>} sub="Feel free to reach out for collaborations or just a hello." />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          {/* LEFT */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="space-y-3">
            <h3 className="font-display text-2xl font-bold text-white mb-6">Contact Info</h3>
            {SOCIALS.map((it, i) => {
              const cardContent = (
                <>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#00F5FF]/15 to-[#EC4899]/15 ring-1 ring-[#00F5FF]/20 group-hover:ring-[#00F5FF]/50 transition-all flex-shrink-0">
                    <FontAwesomeIcon icon={it.icon} className="h-4 w-4 text-[#00F5FF]" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-cyan-100/45 uppercase tracking-widest">{it.label}</div>
                    <div className="font-mono text-sm text-white mt-0.5">{it.value}</div>
                  </div>
                </>
              );

              if (it.href === "#") {
                return (
                  <motion.div
                    key={it.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-4 rounded-2xl glass p-4 group"
                  >
                    {cardContent}
                  </motion.div>
                );
              }

              return (
                <motion.a
                  key={it.label}
                  href={it.href}
                  target={it.href.startsWith("http") ? "_blank" : undefined}
                  rel={it.href.startsWith("http") ? "noreferrer" : undefined}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 rounded-2xl glass p-4 transition-colors hover:border-[#00F5FF]/40 group"
                >
                  {cardContent}
                </motion.a>
              );
            })}
            <div className="mt-2 flex items-center gap-2.5 rounded-2xl glass p-4">
              <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-sm text-emerald-400">Open to collaboration &amp; opportunities</span>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.form onSubmit={submit} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="neon-border rounded-2xl p-7 space-y-4 backdrop-blur-sm">
            <h3 className="font-display text-2xl font-bold text-white mb-6">Send a Message</h3>
            <div className="mb-4 flex items-center gap-1.5 border-b border-[#00F5FF]/10 pb-4">
              <div className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" /><div className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" /><div className="h-2.5 w-2.5 rounded-full bg-[#00F5FF]" />
              <span className="ml-2 font-mono text-[10px] text-cyan-100/40">~/contact/message.sh</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="font-mono text-[11px] text-cyan-100/60 uppercase tracking-wider">Name</label>
                <Input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your Name" className="bg-[#0B0F19]/60 border-[#00F5FF]/15 text-white placeholder:text-cyan-100/25 font-mono focus-visible:ring-[#00F5FF] rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="font-mono text-[11px] text-cyan-100/60 uppercase tracking-wider">Email</label>
                <Input id="contact-email" name="email" autoComplete="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" className="bg-[#0B0F19]/60 border-[#00F5FF]/15 text-white placeholder:text-cyan-100/25 font-mono focus-visible:ring-[#00F5FF] rounded-xl" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="font-mono text-[11px] text-cyan-100/60 uppercase tracking-wider">Subject</label>
              <Input id="contact-subject" name="subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Opportunity, collaboration, or hello" className="bg-[#0B0F19]/60 border-[#00F5FF]/15 text-white placeholder:text-cyan-100/25 font-mono focus-visible:ring-[#00F5FF] rounded-xl" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="font-mono text-[11px] text-cyan-100/60 uppercase tracking-wider">Message</label>
              <Textarea id="contact-message" name="message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write your message here..." className="bg-[#0B0F19]/60 border-[#00F5FF]/15 text-white placeholder:text-cyan-100/25 font-mono focus-visible:ring-[#00F5FF] rounded-xl resize-none" />
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6] text-[#0B0F19] font-bold shine glow-cyan-box h-12 text-sm rounded-xl">
              {loading ? <span className="flex items-center gap-2"><span className="animate-spin h-4 w-4 border-2 border-[#0B0F19] border-t-transparent rounded-full" /> Sending...</span>
                : <><FontAwesomeIcon icon={faPaperPlane} className="mr-2 h-4 w-4" /> Send Message</>}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
