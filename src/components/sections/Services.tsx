"use client";

import {
  FaChalkboardTeacher,
  FaComments,
  FaUserFriends,
  FaUserGraduate,
} from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { MotionSection } from "@/components/ui/MotionSection";
import {
  ItalicAccent,
  SectionHeading,
} from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/constants";
import { serviceWhatsAppLink } from "@/lib/whatsapp";

const ICONS = {
  adult: FaComments,
  teen: FaUserFriends,
  supervision: FaUserGraduate,
  groups: FaChalkboardTeacher,
} as const;

export function Services() {
  return (
    <MotionSection id="servicos" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <SectionHeading
          label="Como posso te ajudar"
          title={
            <>
              Um cuidado feito para o seu{" "}
              <ItalicAccent>momento</ItalicAccent>.
            </>
          }
          className="mb-12"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon];
            return (
              <article
                key={service.id}
                className="flex h-full flex-col rounded-soft border border-[#C4785A]/20 bg-card p-7 transition-transform duration-300 hover:-translate-y-0.5 hover:border-[#C4785A]/45"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C4785A] text-[#F7F1E8]">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="font-serif text-xl text-charcoal sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-muted">
                  {service.description}
                </p>
                <p className="mt-4 text-sm text-muted/80">Consulte valores</p>
                <Button
                  href={serviceWhatsAppLink(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  className="mt-5 w-full sm:w-auto"
                >
                  Saiba mais
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
