"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#approche", label: "L'approche" },
  { href: "#methode", label: "La méthode" },
  { href: "#honoraires", label: "Honoraires" },
  { href: "#temoignages", label: "Témoignages" },
  { href: "#contact", label: "Contact" },
];

function MarkIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="13" fill="none" stroke="#dfe3d8" strokeWidth="1.5" />
      <path d="M 24 4 A 20 20 0 0 1 41.3 14" fill="none" stroke="#35714b" strokeWidth="7" strokeLinecap="round" />
      <path d="M 41.3 34 A 20 20 0 0 1 6.7 34" fill="none" stroke="#7ba574" strokeWidth="7" strokeLinecap="round" />
      <path d="M 6.7 14 A 20 20 0 0 1 17 5.3" fill="none" stroke="#df8a2e" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled || open
            ? "bg-paper/92 shadow-[0_1px_0_var(--color-line),0_12px_32px_-24px_rgba(33,54,42,0.35)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#haut" className="flex items-center gap-3" aria-label="Julien Mercier, retour en haut de page">
          <MarkIcon className="h-10 w-10" />
          <span className="leading-tight">
            <span className="font-display block text-[1.05rem] text-pine">Julien Mercier</span>
            <span className="block text-[0.62rem] font-bold uppercase tracking-[0.22em] text-leaf">
              Nutritionniste
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.92rem] font-semibold text-pine-soft transition-colors hover:text-leaf-deep"
            >
              {link.label}
            </a>
          ))}
          <a href="tel:+33639981234" className="btn btn-primary !px-5 !py-3 text-[0.88rem]">
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4" aria-hidden="true">
              <path d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.9a1.5 1.5 0 0 1 1.48 1.25l.43 2.57a1.5 1.5 0 0 1-.86 1.62l-1.2.55a12.05 12.05 0 0 0 6.76 6.76l.55-1.2a1.5 1.5 0 0 1 1.62-.86l2.57.43A1.5 1.5 0 0 1 18 14.6v1.9a1.5 1.5 0 0 1-1.5 1.5A14.5 14.5 0 0 1 2 3.5Z" />
            </svg>
            06 39 98 12 34
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-pine lg:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h10" />
            )}
          </svg>
        </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        className={`fixed inset-0 top-[76px] z-40 bg-paper transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex h-full flex-col gap-2 overflow-y-auto px-6 pt-6 pb-10" aria-label="Navigation mobile">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display border-b border-line py-4 text-[1.7rem] text-pine transition-colors hover:text-leaf"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-6 flex flex-col gap-3">
            <a href="tel:+33639981234" onClick={() => setOpen(false)} className="btn btn-primary w-full">
              Appeler — 06 39 98 12 34
            </a>
            <a
              href="mailto:contact@example.com"
              onClick={() => setOpen(false)}
              className="btn btn-secondary w-full"
            >
              contact@example.com
            </a>
          </div>
          <p className="mt-8 text-sm leading-relaxed text-pine-soft">
            12 rue des Lilas, 21121 Fontaine-lès-Dijon
            <br />
            45 route des Vergers, 21130 Villers-les-Pots (Auxonne)
          </p>
        </nav>
      </div>
    </header>
  );
}
