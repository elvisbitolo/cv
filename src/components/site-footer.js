"use client";

import Link from "next/link";
import {
  Github,
  Linkedin,
  Youtube,
  MessageCircle,
  Mail,
  ArrowUpRight,
  MapPin
} from "lucide-react";
import { profile } from "@/lib/profile-data";
import { FiverrMark } from "./fiverr-mark";

const socialLinks = [
  {
    name: "GitHub",
    handle: "/elvisbitolo",
    href: "https://github.com/elvisbitolo",
    icon: Github,
    iconTile: "bg-white text-[#181717]",
    accent: "hover:border-white/50 hover:bg-white/[0.06]"
  },
  {
    name: "LinkedIn",
    handle: "/in/elvis-bitolo",
    href: "https://www.linkedin.com/in/elvis-bitolo/",
    icon: Linkedin,
    iconTile: "bg-[#0A66C2] text-white",
    accent: "hover:border-[#0a66c2] hover:bg-[#0a66c2]/10"
  },
  {
    name: "Medium",
    handle: "@elvisbitolo11",
    href: "https://medium.com/@elvisbitolo11",
    mark: "M",
    iconTile: "bg-white text-black",
    accent: "hover:border-white/50 hover:bg-white/[0.06]"
  },
  {
    name: "YouTube",
    handle: "@ElvisBitolo-7",
    href: "https://www.youtube.com/@ElvisBitolo-7",
    icon: Youtube,
    iconTile: "bg-[#FF0033] text-white",
    accent: "hover:border-[#ff0033] hover:bg-[#ff0033]/10"
  },
  {
    name: "X",
    handle: "@bitol80319",
    href: "https://x.com/bitol80319",
    mark: "𝕏",
    iconTile: "bg-black text-white",
    accent: "hover:border-white/50 hover:bg-white/[0.06]"
  },
  {
    name: "Fiverr",
    handle: "fullstack_elvis",
    href: "https://www.fiverr.com/users/fullstack_elvis/",
    customMark: true,
    iconTile: "bg-[#1dbf73] text-white",
    accent: "hover:border-[#1dbf73] hover:bg-[#1dbf73]/10"
  },
  {
    name: "WhatsApp",
    handle: "Chat with me",
    href: profile.whatsapp,
    icon: MessageCircle,
    iconTile: "bg-[#25D366] text-white",
    accent: "hover:border-[#25d366] hover:bg-[#25d366]/10"
  }
];

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-white/10 bg-[#101114] text-white">
      <section className="section-shell py-14 text-center sm:py-16">
        <p className="text-xs font-black uppercase tracking-[0.28em] text-copper">
          Let’s connect
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-balance text-3xl font-black leading-tight sm:text-5xl">
          Have a project in mind?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
          Let’s build something useful together. Reach out, follow my work,
          or connect with me on your preferred platform.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-copper px-7 py-3 text-sm font-black text-[#171311] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
        >
          <Mail size={18} aria-hidden="true" />
          Get in touch
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </section>

      <section
        aria-labelledby="footer-social-heading"
        className="border-y border-white/10 bg-black/20"
      >
        <div className="section-shell py-10 sm:py-12">
          <div className="mb-7 flex items-center gap-4">
            <span className="h-px flex-1 bg-copper/70" />
            <h2
              id="footer-social-heading"
              className="text-center text-xl font-black tracking-tight sm:text-2xl"
            >
              Follow me on
            </h2>
            <span className="h-px flex-1 bg-copper/70" />
          </div>

          <nav
            aria-label="Social media profiles"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          >
            {socialLinks.map(({ name, handle, href, icon: Icon, mark, customMark, iconTile, accent }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name}: ${handle}`}
                className={`group flex min-w-0 items-center gap-3 rounded-xl border border-white/20 bg-white/[0.025] px-3 py-4 text-left transition duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper sm:px-4 ${accent}`}
              >
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg text-xl font-black transition group-hover:scale-105 ${iconTile}`}>
                  {customMark ? <FiverrMark size={30} /> : Icon ? <Icon size={23} aria-hidden="true" /> : mark}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-black text-white">
                    {name}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-white/60">
                    {handle}
                  </span>
                </span>
                <ArrowUpRight
                  size={14}
                  className="ml-auto shrink-0 text-white/35 transition group-hover:text-white"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="section-shell flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-base font-black uppercase tracking-wide text-white">
            {profile.name}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-white/60">
            <MapPin size={13} className="text-copper" aria-hidden="true" />
            Software Developer · {profile.location}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/65"
        >
          <Link href="/projects" className="transition hover:text-copper">Projects</Link>
          <Link href="/services" className="transition hover:text-copper">Services</Link>
          <Link href="/hire-me" className="transition hover:text-copper">Hire me</Link>
          <Link href="/#contact" className="transition hover:text-copper">Contact</Link>
        </nav>

        <p className="text-xs text-white/45 sm:text-right">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
