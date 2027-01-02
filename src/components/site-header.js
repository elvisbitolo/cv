"use client";

import Link from "next/link";
import { Download, Github, Linkedin, Menu, Moon, Sun, X } from "lucide-react";
import { FiverrMark } from "./fiverr-mark";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

const navItems = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Work", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Hire me", href: "/hire-me" },
  { label: "Resume", href: "/#resume" },
  { label: "Contact", href: "/#contact" }
];

function useTheme() {
  const dark = useSyncExternalStore(
    (callback) => {
      const observer = new MutationObserver(callback);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      return () => observer.disconnect();
    },
    () => document.documentElement.classList.contains("dark"),
    () => false
  );

  const toggle = useCallback(() => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }, []);

  return [dark, toggle];
}

function ThemeIcon({ dark }) {
  return (
    <span className="relative block h-5 w-5" aria-hidden="true">
      <Sun
        size={20}
        className={`absolute inset-0 transition duration-300 ${dark ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"}`}
      />
      <Moon
        size={20}
        className={`absolute inset-0 transition duration-300 ${dark ? "rotate-90 opacity-0" : "rotate-0 opacity-100"}`}
      />
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, toggleTheme] = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the page behind the mobile navigation still while it is open.
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) document.body.style.paddingRight = scrollbarWidth + "px";
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className={`no-print sticky top-0 ${open ? "z-[100]" : "z-50"} border-b border-ink/10 bg-paper/90 backdrop-blur transition-shadow duration-300 ${scrolled ? "shadow-soft" : ""}`}>
      <div className={`section-shell flex items-center justify-between transition-[height] duration-300 ${scrolled ? "h-14" : "h-16"}`}>
        <Link href="/" className="focus-ring rounded-md text-sm font-black uppercase tracking-wide">
          Elvis Bitolo
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold text-ink/70 transition-colors hover:text-ink">
              {item.label}
            </Link>
          ))}
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="focus-ring rounded-md p-2 text-ink/70 hover:text-ink"
          >
            <ThemeIcon dark={dark} />
          </button>
          <Link href="https://github.com/elvisbitolo" aria-label="GitHub" className="text-ink/70 hover:text-ink">
            <Github size={20} />
          </Link>
          <Link href="https://www.linkedin.com/in/elvis-bitolo/" aria-label="LinkedIn" className="text-ink/70 hover:text-ink">
            <Linkedin size={20} />
          </Link>
          <a
            href="https://www.fiverr.com/users/fullstack_elvis/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hire me on Fiverr (opens in a new tab)"
            title="Hire me on Fiverr"
            className="focus-ring rounded-full transition hover:scale-105"
          >
            <FiverrMark size={27} />
          </a>
          <Link
            href="/#resume"
            aria-label="Download CV"
            className="focus-ring rounded-md p-2 text-ink/70 hover:text-ink"
          >
            <Download size={18} />
          </Link>
          <Link
            href="/#contact"
            className="focus-ring inline-flex items-center rounded-full bg-ink px-4 py-2 text-sm font-bold text-white transition hover:bg-moss dark:bg-copper dark:text-white dark:hover:bg-moss"
          >
            Get a quote
          </Link>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="focus-ring rounded-md p-2 text-ink/70 hover:text-ink"
          >
            <ThemeIcon dark={dark} />
          </button>
          <button
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation-overlay"
            className="focus-ring rounded-md border border-ink/15 p-2"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-navigation-overlay" className="fixed inset-0 z-[110] flex min-h-[100dvh] flex-col overflow-y-auto overscroll-contain bg-paper text-ink" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="section-shell flex h-16 shrink-0 items-center justify-between border-b border-ink/10">
            <Link href="/" onClick={() => setOpen(false)} className="focus-ring rounded-md text-sm font-black uppercase tracking-wide">Elvis Bitolo</Link>
            <div className="flex items-center gap-2">
              <button onClick={toggleTheme} aria-label="Toggle dark mode" className="focus-ring rounded-md p-2 text-ink/70 hover:text-ink"><ThemeIcon dark={dark} /></button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close navigation menu" className="focus-ring rounded-md border border-ink/15 p-2"><X size={22} /></button>
            </div>
          </div>
          <nav aria-label="Mobile navigation links" className="section-shell flex flex-1 flex-col justify-center gap-1 py-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="focus-ring rounded-lg px-4 py-3.5 text-lg font-semibold transition-colors hover:bg-surface">{item.label}</Link>
            ))}
            <Link href="/#contact" onClick={() => setOpen(false)} className="focus-ring mt-5 inline-flex min-h-14 items-center justify-center rounded-full bg-copper px-6 py-4 text-base font-bold text-white shadow-sm transition hover:brightness-105">Get a quote</Link>
            <a href="https://www.fiverr.com/users/fullstack_elvis/" target="_blank" rel="noopener noreferrer" className="focus-ring mt-3 inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#1dbf73]/40 px-6 py-4 text-base font-bold text-[#138a53] dark:text-[#5be0a0]"><FiverrMark size={24} />Hire me on Fiverr</a>
          </nav>
          <div className="section-shell shrink-0 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center text-xs text-ink/45">Software Developer · Nairobi, Kenya</div>
        </div>
      ) : null}
    </header>
  );
}
