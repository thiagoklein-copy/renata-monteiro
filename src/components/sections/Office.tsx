"use client";

import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { MotionSection } from "@/components/ui/MotionSection";
import {
  ItalicAccent,
  SectionHeading,
} from "@/components/ui/SectionHeading";
import {
  ADDRESS,
  ADDRESS_SHORT,
  HOURS,
  WHATSAPP_DISPLAY,
} from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

const SCHEDULE_DAYS = [
  { day: "Seg", slots: ["09:00", "14:00", "18:00"], available: true },
  { day: "Ter", slots: ["10:00", "16:00"], available: true },
  { day: "Qua", slots: ["09:00", "11:00", "19:00"], available: true },
  { day: "Qui", slots: ["14:00", "17:00"], available: true },
  { day: "Sex", slots: ["09:00", "15:00"], available: true },
  { day: "Sáb", slots: ["09:00", "12:00"], available: true },
  { day: "Dom", slots: [], available: false },
] as const;

function ScheduleMockup() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="rounded-[2.5rem] border-4 border-charcoal/10 bg-charcoal p-3 shadow-soft">
        <div className="overflow-hidden rounded-[2rem] bg-cream">
          <div className="border-b border-charcoal/8 px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-terracotta">
              Horários disponíveis
            </p>
            <p className="mt-1 font-serif text-lg text-charcoal">
              Próximos dias
            </p>
          </div>

          <div className="space-y-2 p-4">
            {SCHEDULE_DAYS.map((item) => (
              <div
                key={item.day}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 ${
                  item.available ? "bg-beige/60" : "bg-charcoal/5 opacity-60"
                }`}
              >
                <span className="w-8 text-sm font-medium text-charcoal">
                  {item.day}
                </span>
                {item.available ? (
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {item.slots.map((slot) => (
                      <span
                        key={slot}
                        className="rounded-full bg-cream px-2.5 py-1 text-xs text-muted ring-1 ring-charcoal/8"
                      >
                        {slot}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-muted">Fechado</span>
                )}
              </div>
            ))}
          </div>

          <div className="border-t border-charcoal/8 p-4">
            <a
              href={whatsappLink(
                "Oi Patrícia! Quero consultar horários disponíveis."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp py-3 text-sm font-medium text-white"
            >
              <FaWhatsapp aria-hidden />
              Agendar pelo WhatsApp
            </a>
            <p className="mt-2 text-center text-[0.65rem] text-muted">
              Ilustrativo — confirme horários pelo WhatsApp
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Office() {
  return (
    <MotionSection id="consultorio" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <ScheduleMockup />

        <div>
          <SectionHeading
            label="Meu consultório"
            title={
              <>
                Atendo presencialmente em Canoas, e{" "}
                <ItalicAccent>online</ItalicAccent> para todo o Brasil.
              </>
            }
          />

          <div className="mt-8 space-y-4">
            <article className="rounded-soft border-l-4 border-l-terracotta bg-card p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-terracotta">
                Endereço
              </p>
              <p className="mt-2 text-base leading-relaxed text-charcoal">
                {ADDRESS}
              </p>
            </article>

            <article className="rounded-soft border border-charcoal/8 bg-cream p-6">
              <p className="text-sm font-medium text-charcoal">Horários</p>
              <ul className="mt-2 space-y-1 text-sm text-muted">
                <li>{HOURS.weekdays}</li>
                <li>{HOURS.saturday}</li>
                <li>{HOURS.sunday}</li>
              </ul>
              <p className="mt-4 text-sm text-muted">
                <span className="font-medium text-charcoal">WhatsApp:</span>{" "}
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring rounded text-terracotta underline-offset-2 hover:underline"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </p>
            </article>

            <div
              className="flex h-56 flex-col items-center justify-center rounded-soft border border-charcoal/8 bg-beige/80 sm:h-64"
              role="img"
              aria-label={`Mapa — ${ADDRESS_SHORT}`}
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/15">
                <svg
                  className="h-6 w-6 text-terracotta"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <p className="px-4 text-center text-sm text-muted">
                Mapa — {ADDRESS_SHORT}
              </p>
            </div>

            <Button
              href={whatsappLink(
                "Oi Patrícia! Quero consultar horários disponíveis."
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
