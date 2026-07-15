"use client";

import { MotionSection } from "@/components/ui/MotionSection";
import {
  ItalicAccent,
  SectionHeading,
} from "@/components/ui/SectionHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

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
                  Antes de tudo isso, eu sou <ItalicAccent>humana</ItalicAccent>
                  .
                </>
              }
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              <p>
                Há nove anos caminho ao lado de adolescentes e adultos na
                Terapia Cognitivo-Comportamental — em sessões individuais,
                presenciais e online. Escuto histórias reais, em momentos
                frágeis e em recomeços.
              </p>
              <p>
                Também atuo como supervisora clínica e conduzo grupos de estudo
                e palestras sobre saúde mental. Gosto de formar e acompanhar
                quem escolhe cuidar de pessoas.
              </p>
              <p>
                Minha forma de trabalhar mistura rigor técnico com calor humano.
                Acredito que leveza, acolhimento e conexão verdadeira fazem
                parte do processo terapêutico — tanto quanto a técnica.
              </p>
              <p>
                Às vezes compartilho um pedacinho da minha própria história na
                sessão. Não para deslocar o foco, mas para lembrar: você não
                está sozinha(o).
              </p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xs lg:col-span-2 lg:max-w-none lg:pt-2">
            <PlaceholderImage
              src="/images/about-portrait.jpg"
              alt="Renata Monteiro em ambiente acolhedor, com luz natural suave"
              fill
              sizes="(max-width: 1024px) 280px, 320px"
              className="aspect-[3/4] w-full rounded-softer"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <article className="rounded-soft border-l-4 border-l-[#C4785A] bg-card p-6 sm:p-7">
              <p className="font-serif text-3xl text-[#C4785A]">9 anos</p>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                de experiência clínica em TCC
              </p>
            </article>
            <article className="rounded-soft border-l-4 border-l-[#C4785A] bg-card p-6 sm:p-7">
              <p className="font-serif text-3xl text-[#C4785A]">Supervisora</p>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                clínica e formadora de grupos de estudo
              </p>
            </article>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
