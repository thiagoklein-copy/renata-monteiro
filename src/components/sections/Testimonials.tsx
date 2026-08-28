"use client";

import { FaQuoteLeft } from "react-icons/fa";
import { MotionSection } from "@/components/ui/MotionSection";
import {
  ItalicAccent,
  SectionHeading,
} from "@/components/ui/SectionHeading";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEWS_COUNT,
  TESTIMONIALS,
} from "@/lib/constants";

export function Testimonials() {
  return (
    <MotionSection
      id="depoimentos"
      className="bg-beige/50 py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            label="O que dizem sobre o meu trabalho"
            title={
              <>
                Histórias de quem <ItalicAccent>confiou</ItalicAccent>.
              </>
            }
            className="mb-0"
          />
          <p
            className="inline-flex shrink-0 items-center self-start rounded-full bg-terracotta px-4 py-2 text-sm text-cream sm:self-auto"
            aria-label={`Avaliação ${GOOGLE_RATING} de cinco estrelas com ${GOOGLE_REVIEWS_COUNT} avaliações reais no Google`}
          >
            <span className="mr-2 tracking-wide" aria-hidden>
              ★★★★★
            </span>
            {GOOGLE_RATING} · {GOOGLE_REVIEWS_COUNT} avaliações reais no Google
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.author}
              className="flex h-full flex-col rounded-soft bg-card p-7 shadow-card"
            >
              <FaQuoteLeft
                className="mb-4 h-5 w-5 text-terracotta/70"
                aria-hidden
              />
              <blockquote className="flex-1 text-base leading-relaxed text-charcoal/90">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <footer className="mt-6 border-t border-charcoal/8 pt-4">
                <cite className="not-italic text-sm font-medium text-charcoal">
                  {item.author}
                </cite>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
