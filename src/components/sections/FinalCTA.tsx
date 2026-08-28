"use client";

import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { MotionSection } from "@/components/ui/MotionSection";
import { ItalicAccentLight } from "@/components/ui/SectionHeading";
import { whatsappLink } from "@/lib/whatsapp";

export function FinalCTA() {
  return (
    <MotionSection className="relative overflow-hidden bg-espresso py-20 sm:py-24 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        aria-hidden
      >
        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-terracotta/30 blur-3xl" />
      </div>

      <div className="container-page relative z-10 max-w-3xl text-center">
        <div className="mx-auto mb-6 h-1.5 w-16 rounded-full bg-terracotta" />
        <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em] text-cream sm:text-4xl lg:text-5xl">
          Você merece um espaço seguro para{" "}
          <ItalicAccentLight>ser ouvido</ItalicAccentLight>.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
          Dê o primeiro passo. Estou aqui para caminhar com você, com ética e
          acolhimento.
        </p>
        <Button
          href={whatsappLink("Oi Patrícia! Gostaria de agendar uma consulta.")}
          target="_blank"
          rel="noopener noreferrer"
          variant="accent"
          className="mt-10 px-8 py-3.5 text-base"
        >
          <FaWhatsapp className="h-5 w-5" aria-hidden />
          Falar com a Patrícia no WhatsApp
        </Button>
      </div>
    </MotionSection>
  );
}
