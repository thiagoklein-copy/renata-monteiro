"use client";

import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { MotionSection } from "@/components/ui/MotionSection";
import { ItalicAccentLight } from "@/components/ui/SectionHeading";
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
      "Marcamos um horário, presencial em Canoas ou online, e nos conhecemos com calma.",
  },
  {
    number: "03",
    title: "Caminho construído junto",
    description:
      "A partir daí, construímos juntos(as) um processo terapêutico no seu ritmo, com técnica e responsabilidade.",
  },
] as const;

export function HowItWorks() {
  return (
    <MotionSection
      id="como-funciona"
      className="relative overflow-hidden bg-espresso py-20 sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        aria-hidden
      >
        <div className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-terracotta/20 blur-3xl" />
        <div className="absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl" />
      </div>

      <div className="container-page relative">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#D4A080]">
            Como funciona
          </p>
          <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em] text-cream sm:text-4xl lg:text-[2.75rem]">
            Cuidado real, em{" "}
            <ItalicAccentLight>três passos</ItalicAccentLight>.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream/75 sm:text-lg">
            Sem burocracia. Sem julgamento. Só acolhimento e escuta desde o
            primeiro contato.
          </p>
        </div>

        <ol className="grid gap-5 md:grid-cols-3 md:gap-6">
          {STEPS.map((step) => (
            <li key={step.number}>
              <article className="flex h-full flex-col rounded-soft bg-cream p-6 sm:p-7">
                <p className="font-serif text-sm font-medium text-terracotta">
                  {step.number} · {step.title}
                </p>
                <p className="mt-3 flex-1 text-base leading-relaxed text-muted">
                  {step.description}
                </p>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex justify-center">
          <Button
            href={whatsappLink("Oi Patrícia! Quero dar o primeiro passo.")}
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
