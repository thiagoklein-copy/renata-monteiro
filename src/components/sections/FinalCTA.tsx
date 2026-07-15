"use client";

import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { MotionSection } from "@/components/ui/MotionSection";
import { whatsappLink } from "@/lib/whatsapp";

export function FinalCTA() {
  return (
    <MotionSection className="relative overflow-hidden bg-[#3B241D] py-20 sm:py-24 lg:py-28">
      <div className="container-page relative z-10 max-w-3xl text-center">
        <div className="mx-auto mb-6 h-1.5 w-16 rounded-full bg-[#C4785A]" />
        <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em] text-[#F7F1E8] sm:text-4xl lg:text-5xl">
          Você merece um espaço só seu para{" "}
          <em className="italic font-normal text-[#D4A080]">respirar</em>.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#F7F1E8]/75 sm:text-lg">
          Dê o primeiro passo. Estou aqui para caminhar com você.
        </p>
        <Button
          href={whatsappLink("Oi Renata! Gostaria de agendar uma consulta.")}
          target="_blank"
          rel="noopener noreferrer"
          variant="accent"
          className="mt-10 px-8 py-3.5 text-base"
        >
          <FaWhatsapp className="h-5 w-5" aria-hidden />
          Falar com a Renata no WhatsApp
        </Button>
      </div>
    </MotionSection>
  );
}
