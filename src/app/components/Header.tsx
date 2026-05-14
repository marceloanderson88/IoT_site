"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "../data/site";

const navLinks = [
  { href: "#sobre", label: "O curso" },
  { href: "#aprender", label: "O que vai aprender" },
  { href: "#conteudo", label: "Conteúdo" },
  { href: "#para-quem", label: "Para quem é" },
  { href: "#oferta", label: "Investimento" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/5 bg-ink-950/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom flex h-16 items-center justify-between md:h-20">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-3">
          <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-electric-500 to-electric-700 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-white"
              aria-hidden="true"
            >
              <path
                d="M4 12h3l2-6 4 12 2-6h5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="leading-tight">
            <div className="font-display text-base font-semibold text-white">
              {siteConfig.courseName}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric-400">
              curso online
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex">
          <ul className="flex items-center gap-7 font-medium text-sm text-slate-300">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative transition-colors hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-electric-400 after:transition-all hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <a href={siteConfig.checkoutUrl} className="btn-primary hidden lg:inline-flex">
          Matricule-se agora
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path
              d="M5 12h14m-6-6 6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        {/* Mobile burger */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="Abrir menu"
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-white lg:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            {open ? (
              <path
                d="m6 6 12 12M6 18 18 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden">
          <div className="border-t border-white/5 bg-ink-950/95 backdrop-blur-xl">
            <nav className="container-custom py-5">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-3 text-slate-200 hover:bg-white/5 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="pt-3">
                  <a
                    href={siteConfig.checkoutUrl}
                    onClick={() => setOpen(false)}
                    className="btn-primary w-full"
                  >
                    Matricule-se agora
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
