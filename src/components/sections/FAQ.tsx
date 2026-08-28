"use client";

import { FaWhatsapp } from "react-icons/fa";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { MotionSection } from "@/components/ui/MotionSection";
import {
  ItalicAccent,
  SectionHeading,
} from "@/components/ui/SectionHeading";
import { FAQ_ITEMS } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

export function FAQ() {
  return (
    <MotionSection id="duvidas" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <SectionHeading
            label="Dúvidas"
            title={
              <>
                Perguntas <ItalicAccent>frequentes</ItalicAccent>.
              </>
            }
            description="Se algo ainda ficou no ar, me chama — teremos todo o tempo do mundo para conversar."
          />
          <Button
            href={whatsappLink(
              "Oi Patrícia! Tenho uma dúvida sobre o atendimento."
            )}
            target="_blank"
            rel="noopener noreferrer"
            variant="accent"
            className="mt-8"
          >
            <FaWhatsapp aria-hidden />
            Tirar dúvida no WhatsApp
          </Button>
        </div>

        <Accordion items={FAQ_ITEMS} />
      </div>
    </MotionSection>
  );
}
