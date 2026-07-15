"use client";

import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { MotionSection } from "@/components/ui/MotionSection";
import { whatsappLink } from "@/lib/whatsapp";

const STEPS = [
  {
    number: "01",
    title: "Primeiro contato",
    description:
      "Você me chama no WhatsApp e conta um pouco do que está sentindo. Sem compromisso.",
  },
  {
    number: "02",
    title: "Sessão de acolhimento",
    description:
      "Marcamos um horário, presencial em Novo Hamburgo ou online, e nos conhecemos com calma.",
  },
  {
    number: "03",
    title: "Caminho construído junto",
    description:
      "A partir daí, construímos juntos(as) um processo terapêutico no seu ritmo, com técnica e afeto.",
  },
] as const;

export function HowItWorks() {
  return (
    <MotionSection
      id="como-funciona"
      className="relative overflow-hidden bg-beige py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page relative">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#C4785A]">
            Como funciona
          </p>
          <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em] text-charcoal sm:text-4xl lg:text-[2.75rem]">
            Cuidado de verdade, em{" "}
            <em className="italic font-normal text-[#C4785A]">três passos</em>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Acolhimento e escuta desde o primeiro contato.
          </p>
        </div>

        <ol className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3 md:gap-0">
          {STEPS.map((step, index) => (
            <li
              key={step.number}
              className="relative flex flex-col md:items-center md:px-4 md:text-center"
            >
              <div className="relative z-10 mb-5 flex items-center gap-3 md:mb-6 md:justify-center">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#C4785A] font-serif text-lg font-semibold text-[#F7F1E8]">
                  {step.number}
                </div>
              </div>

              {/* Conector: linha simples entre os círculos */}
              {index < STEPS.length - 1 ? (
                <div
                  className="pointer-events-none absolute left-[calc(50%+1.75rem)] right-[calc(-50%+1.75rem)] top-7 z-0 hidden h-[2px] bg-[#C4785A] md:block"
                  aria-hidden
                />
              ) : null}

              <article className="flex-1 rounded-2xl border border-[#C4785A]/25 bg-cream p-6">
                <h3 className="font-serif text-xl text-charcoal sm:text-[1.35rem]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {step.description}
                </p>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex justify-center">
          <Button
            href={whatsappLink("Oi Renata! Quero dar o primeiro passo.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="accent"
            className="px-8"
          >
            <FaWhatsapp className="h-5 w-5" aria-hidden />
            Vamos começar
          </Button>
        </div>
      </div>
    </MotionSection>
  );
}
