import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/profile-data";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-ink/10 bg-paper py-8">
      <div className="section-shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-black text-ink">Elvis Bitolo Khanyanga</p>
          <p className="mt-1 text-xs text-ink/55">Software Developer · Nairobi, Kenya</p>
          <p className="mt-2 text-xs text-ink/45">&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink/65">
          <Link href="/projects" className="hover:text-copper">Projects</Link>
          <Link href="/services" className="hover:text-copper">Services</Link>
          <Link href="/hire-me" className="hover:text-copper">Hire me</Link>
          <a href={`mailto:${profile.email}`} className="hover:text-copper">Email</a>
        </nav>
        <div className="flex items-center gap-4">
          <a href="https://github.com/elvisbitolo" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-ink/60 hover:text-copper"><Github size={19} /></a>
          <a href="https://www.linkedin.com/in/elvis-bitolo/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-ink/60 hover:text-copper"><Linkedin size={19} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email Elvis" className="text-ink/60 hover:text-copper"><Mail size={19} /></a>
        </div>
      </div>
    </footer>
  );
}
