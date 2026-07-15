"use client";

import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { MotionSection } from "@/components/ui/MotionSection";
import {
  ItalicAccent,
  SectionHeading,
} from "@/components/ui/SectionHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ADDRESS, ADDRESS_SHORT, WHATSAPP_DISPLAY } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

export function Office() {
  return (
    <MotionSection id="consultorio" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <PlaceholderImage
          src="/images/office-chair.jpg"
          alt="Consultório aconchegante com poltrona e luz natural"
          fill
          sizes="(max-width: 1024px) 90vw, 480px"
          className="aspect-[4/5] w-full rounded-softer"
        />

        <div>
          <SectionHeading
            label="Meu consultório"
            title={
              <>
                Atendo presencialmente em Novo Hamburgo, e{" "}
                <ItalicAccent>online</ItalicAccent> para todo o Brasil.
              </>
            }
          />

          <div className="mt-8 space-y-4">
            <article className="rounded-soft border-l-4 border-l-[#C4785A] bg-card p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#C4785A]">
                Endereço
              </p>
              <p className="mt-2 text-base leading-relaxed text-charcoal">
                {ADDRESS}
              </p>
            </article>

            <article className="rounded-soft border border-charcoal/8 bg-cream p-6">
              <p className="text-sm text-muted">
                <span className="font-medium text-charcoal">Horários:</span>{" "}
                Terça a sexta, conforme agenda — consulte horários disponíveis
              </p>
              <p className="mt-3 text-sm text-muted">
                <span className="font-medium text-charcoal">WhatsApp:</span>{" "}
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring rounded text-[#C4785A] underline-offset-2 hover:underline"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </p>
            </article>

            <div className="overflow-hidden rounded-soft border border-charcoal/8">
              <iframe
                title={`Mapa — ${ADDRESS_SHORT}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  ADDRESS
                )}&z=16&output=embed`}
                className="h-56 w-full border-0 sm:h-64"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <Button
              href={whatsappLink(
                "Oi Renata! Quero consultar horários disponíveis."
              )}
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              className="w-full sm:w-auto"
            >
              <FaWhatsapp aria-hidden />
              Consultar horários no WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
