"use client";

import { FaQuoteLeft } from "react-icons/fa";
import { MotionSection } from "@/components/ui/MotionSection";
import {
  ItalicAccent,
  SectionHeading,
} from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";

const AVATARS = [
  { src: "/images/avatars/avatar-1.jpg", alt: "Cliente que avaliou no Google" },
  { src: "/images/avatars/avatar-2.jpg", alt: "Cliente que avaliou no Google" },
  { src: "/images/avatars/avatar-3.jpg", alt: "Cliente que avaliou no Google" },
  { src: "/images/avatars/avatar-4.jpg", alt: "Cliente que avaliou no Google" },
  { src: "/images/avatars/avatar-5.jpg", alt: "Cliente que avaliou no Google" },
  { src: "/images/avatars/avatar-6.jpg", alt: "Cliente que avaliou no Google" },
] as const;

export function Testimonials() {
  return (
    <MotionSection
      id="depoimentos"
      className="bg-beige/50 py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <SectionHeading
          label="O que dizem sobre o meu trabalho"
          title={
            <>
              Histórias de quem <ItalicAccent>confiou</ItalicAccent>.
            </>
          }
          className="mb-10 sm:mb-12"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.author}
              className="flex h-full flex-col rounded-soft border-t-4 border-t-[#C4785A] bg-cream p-7"
            >
              <FaQuoteLeft
                className="mb-4 h-5 w-5 text-[#C4785A]"
                aria-hidden
              />
              <blockquote className="flex-1 text-base leading-relaxed text-charcoal/90">
                “{item.quote}”
              </blockquote>
              <footer className="mt-6 border-t border-charcoal/8 pt-4">
                <cite className="not-italic text-sm font-medium text-charcoal">
                  {item.author}
                </cite>
              </footer>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4">
          <div className="flex items-center" aria-hidden>
            {AVATARS.map((avatar, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={avatar.src}
                src={`${avatar.src}?v=br3`}
                alt={avatar.alt}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border-2 border-cream object-cover"
                style={{
                  marginLeft: index === 0 ? 0 : -10,
                  zIndex: AVATARS.length - index,
                }}
              />
            ))}
          </div>

          <p className="inline-flex items-center rounded-full bg-[#C4785A] px-5 py-2.5 text-sm text-[#F7F1E8]">
            <span className="mr-2 tracking-wide" aria-hidden>
              ★★★★★
            </span>
            avaliações do Google
          </p>
        </div>
      </div>
    </MotionSection>
  );
}
