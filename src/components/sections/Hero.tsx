"use client";

import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { whatsappLink } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-28 lg:pt-36"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
      >
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-beige/80 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-terracotta/10 blur-3xl" />
      </div>

      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="font-serif text-4xl leading-[1.1] tracking-[-0.02em] text-[#2B221D] sm:text-5xl lg:text-[3.5rem]">
            Um lugar seguro para você{" "}
            <em className="italic font-normal text-[#C4785A]">existir</em>.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6B5C52] sm:text-lg">
            Atendimento psicológico humanizado para adolescentes e adultos, com
            abordagem Cognitivo-Comportamental (TCC). Presencial em Novo
            Hamburgo ou online, onde você estiver.
          </p>

          <div className="mt-8">
            <Button
              href={whatsappLink(
                "Oi Renata! Gostaria de agendar uma consulta."
              )}
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              className="px-7 py-3.5"
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden />
              Agende sua consulta pelo WhatsApp
            </Button>
          </div>

          <ul className="mt-8 flex flex-col gap-3 text-sm text-[#6B5C52] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#C4785A]" aria-hidden />
              +9 anos de experiência clínica
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#C4785A]" aria-hidden />
              Atendimento presencial e online
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <PlaceholderImage
            src="/images/hero-portrait.jpg"
            alt="Retrato da psicóloga Renata Monteiro em tons neutros e acolhedores"
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 480px"
            className="aspect-[4/5] w-full rounded-softer shadow-soft"
          />
        </div>
      </div>
    </section>
  );
}
