"use client";

import { MotionSection } from "@/components/ui/MotionSection";
import {
  ItalicAccent,
  SectionHeading,
} from "@/components/ui/SectionHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { GOOGLE_RATING, GOOGLE_REVIEWS_COUNT } from "@/lib/constants";

const STAT_CARDS = [
  {
    value: `${GOOGLE_RATING} ★`,
    label: `avaliação média em ${GOOGLE_REVIEWS_COUNT} avaliações no Google`,
  },
  {
    value: "TCC",
    label: "Terapia Cognitivo-Comportamental",
  },
  {
    value: "Ênfases",
    label: "Psicologia Jurídica · Oncológica · Cuidados Paliativos",
  },
] as const;

export function About() {
  return (
    <MotionSection id="sobre" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-3">
            <SectionHeading
              label="Sobre mim"
              title={
                <>
                  Cada pessoa merece um espaço para ser{" "}
                  <ItalicAccent>compreendida</ItalicAccent>.
                </>
              }
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                Sou psicóloga clínica em Canoas, no Rio Grande do Sul, e
                acompanho adolescentes, adultos e idosos — presencialmente no
                consultório ou online, de onde você estiver.
              </p>
              <p>
                Trabalho com a Terapia Cognitivo-Comportamental (TCC), ajudando
                quem enfrenta ansiedade, luto, traumas, insegurança, transições
                de vida e outros desafios emocionais que pedem escuta e cuidado.
              </p>
              <p>
                Tenho ênfase em Psicologia Jurídica e experiência em Psicologia
                Hospitalar Oncológica e Cuidados Paliativos — campos que
                reforçam meu compromisso com um cuidado sensível, técnico e
                humano.
              </p>
              <p>
                Acredito que cada pessoa merece um espaço seguro para ser
                ouvida, compreender suas emoções e construir novos caminhos —
                com ética, acolhimento e responsabilidade.
              </p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xs lg:col-span-2 lg:max-w-none lg:pt-2">
            <PlaceholderImage
              src="/images/about-portrait.jpg"
              alt="Patrícia Vale em ambiente acolhedor, com luz natural suave"
              fill
              sizes="(max-width: 1024px) 280px, 320px"
              className="aspect-[3/4] w-full rounded-softer shadow-card"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5">
            {STAT_CARDS.map((card) => (
              <article
                key={card.value}
                className="rounded-soft border-l-4 border-l-terracotta bg-card p-6 sm:p-7"
              >
                <p className="font-serif text-2xl text-terracotta sm:text-3xl">
                  {card.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {card.label}
                </p>
              </article>
            ))}
          </div>
        </div>

        <p className="mx-auto mt-14 max-w-2xl text-center font-serif text-lg italic leading-relaxed text-charcoal sm:text-xl">
          Meu compromisso: acolher você nesse processo com ética e
          responsabilidade.
        </p>
      </div>
    </MotionSection>
  );
}
