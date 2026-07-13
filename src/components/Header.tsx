"use client";

import { useEffect, useState } from "react";
import type { SiteSettings } from "@/sanity/lib/types";

const NAV_ITEMS = [
  { href: "#leistungen", label: "Leistungen" },
  { href: "#team", label: "Team" },
  { href: "#galerie", label: "Galerie" },
  { href: "#bewertungen", label: "Bewertungen" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Header({ settings }: { settings: SiteSettings }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "bg-seeblau text-nebelweiss shadow-md"
          : "bg-transparent text-seeblau"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="font-display text-xl font-semibold tracking-tight">
          {settings.title}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Hauptnavigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium hover:text-kupferrost transition-colors"
            >
              {item.label}
            </a>
          ))}
          {settings.phone && (
            <a
              href={`tel:${settings.phone.replace(/\s/g, "")}`}
              className="rounded-full bg-kupferrost px-4 py-2 text-sm font-semibold text-nebelweiss hover:bg-kupferrost/90 transition-colors"
            >
              {settings.phone}
            </a>
          )}
        </nav>

        <button
          type="button"
          className="md:hidden rounded p-2"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {menuOpen ? (
              <path
                d="M6 6l12 12M18 6L6 18"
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

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden bg-seeblau px-4 pb-6 text-nebelweiss"
          aria-label="Mobile Navigation"
        >
          <ul className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block py-1 text-base font-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            {settings.phone && (
              <li>
                <a
                  href={`tel:${settings.phone.replace(/\s/g, "")}`}
                  className="inline-block rounded-full bg-kupferrost px-4 py-2 text-sm font-semibold"
                >
                  Jetzt anrufen: {settings.phone}
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
