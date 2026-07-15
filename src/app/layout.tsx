import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";

import { Providers } from "@/providers/providers";
import "@/styles/globals.css";

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anuj Ahlawat // Cybersecurity Engineer & Full Stack Developer",
  description:
    "Anuj Ahlawat — B.Tech CSE @ Bennett University. Cybersecurity engineer, full stack developer, Cloud & AI enthusiast. Building secure, scalable, and intelligent digital experiences.",
  authors: [{ name: "Anuj Ahlawat" }],
  keywords: [
    "Anuj Ahlawat",
    "Cybersecurity",
    "Full Stack Developer",
    "Bennett University",
    "Next.js",
    "AI Security",
    "SIEM",
    "Ethical Hacking",
    "AWS",
  ],
  openGraph: {
    title: "Anuj Ahlawat // Cybersecurity Engineer & Full Stack Developer",
    description: "Building secure, scalable, and intelligent digital experiences.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Anuj Ahlawat // Cybersecurity Engineer & Full Stack Developer",
    description: "Building secure, scalable, and intelligent digital experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${grotesk.variable} ${mono.variable} dark`}>
      <body className="min-h-full bg-[#0B0F19] font-sans text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
