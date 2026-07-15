"use client";

import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { NAV_LINKS } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

export function Header() {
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
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        solid
          ? "border-b border-charcoal/10 bg-[#F7F1E8]/95 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-page flex h-[4.25rem] items-center justify-between gap-4 lg:h-[4.75rem]">
        <a href="#topo" className="focus-ring group rounded-lg">
          <span className="block font-serif text-xl leading-none tracking-tight text-charcoal sm:text-2xl">
            Renata Monteiro
          </span>
          <span className="mt-0.5 block text-[0.7rem] uppercase tracking-[0.14em] text-muted">
            psicóloga clínica
          </span>
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring rounded-md text-sm text-charcoal/80 transition-colors hover:text-charcoal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href={whatsappLink("Oi Renata! Gostaria de agendar uma consulta.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="accent"
            className="hidden px-5 py-2.5 sm:inline-flex"
          >
            Agendar Consulta
          </Button>

          <button
            type="button"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-cream/80 text-charcoal lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FaTimes aria-hidden /> : <FaBars aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`border-t border-charcoal/5 bg-cream lg:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav
          className="container-page flex flex-col gap-1 py-4"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="focus-ring rounded-xl px-3 py-3 text-base text-charcoal hover:bg-beige"
            >
              {link.label}
            </a>
          ))}
          <Button
            href={whatsappLink("Oi Renata! Gostaria de agendar uma consulta.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="accent"
            className="mt-2 w-full"
            onClick={() => setOpen(false)}
          >
            Agendar Consulta
          </Button>
        </nav>
      </div>
    </header>
  );
}
