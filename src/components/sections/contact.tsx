"use client";

import { motion } from "framer-motion";
import {
  GitBranch as Github,
  Globe as Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { SectionHeader } from "@/components/common/section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PROFILE } from "@/constants/profile";
import { submitContactForm } from "@/services/contact.service";
import type { ContactFormData, SocialLink } from "@/types";

const SOCIALS: SocialLink[] = [
  {
    icon: Mail,
    label: "Email",
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: PROFILE.phone,
    href: "tel:+918743852428",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "@anuj-ahlawat",
    href: PROFILE.github,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "@anujahlawat07",
    href: PROFILE.linkedin,
  },
  {
    icon: MapPin,
    label: "Location",
    value: PROFILE.location,
    href: "#",
  },
];

const INITIAL_FORM: ContactFormData = {
  name: "",
  email: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      toast.error("All fields required");
      return;
    }

    setLoading(true);

    try {
      const data = await submitContactForm(form);

      if (data.ok) {
        toast.success("Message transmitted. Anuj will respond soon.");
        setForm(INITIAL_FORM);
      } else {
        toast.error(data.error || "Failed to send");
      }
    } catch {
      toast.error("Network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          tag="CONTACT.SH"
          title={
            <>
              &gt; <span className="neon-text">establish_connection</span>
            </>
          }
          sub="Ping me for opportunities, collaboration, or just to talk security & code."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-3"
          >
            {SOCIALS.map((it, i) => (
              <motion.a
                key={it.label}
                href={it.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 rounded-xl glass p-4 transition-colors hover:border-[#00F5FF]/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#00F5FF]/20 to-[#EC4899]/20 ring-1 ring-[#00F5FF]/30">
                  <it.icon className="h-5 w-5 text-[#00F5FF]" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-cyan-100/60">
                    {it.label.toUpperCase()}
                  </div>
                  <div className="font-mono text-sm text-white">{it.value}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="neon-border rounded-xl p-6 space-y-4"
          >
            <div className="mb-2 flex items-center gap-1.5 border-b border-[#00F5FF]/15 pb-3">
              <div className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#00F5FF]" />
              <span className="ml-2 font-mono text-[10px] text-cyan-100/60">
                ~/contact/message.sh
              </span>
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-[11px] text-cyan-100/70">
                // your name
              </label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="root@anuj:~$ enter_name"
                className="bg-[#0B0F19]/60 border-[#00F5FF]/20 text-white placeholder:text-cyan-100/30 font-mono focus-visible:ring-[#00F5FF]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-[11px] text-cyan-100/70">
                // your email
              </label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@domain.com"
                className="bg-[#0B0F19]/60 border-[#00F5FF]/20 text-white placeholder:text-cyan-100/30 font-mono focus-visible:ring-[#00F5FF]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-[11px] text-cyan-100/70">
                // your message
              </label>
              <Textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project, role, or idea..."
                className="bg-[#0B0F19]/60 border-[#00F5FF]/20 text-white placeholder:text-cyan-100/30 font-mono focus-visible:ring-[#00F5FF]"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#00F5FF] to-[#8B5CF6] text-[#0B0F19] font-semibold shine glow-cyan-box"
            >
              {loading ? (
                "transmitting..."
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" /> ./send_message
                </>
              )}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
