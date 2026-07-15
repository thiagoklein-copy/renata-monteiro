"use client";

import { FormEvent, useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { MotionSection } from "@/components/ui/MotionSection";
import {
  ItalicAccent,
  SectionHeading,
} from "@/components/ui/SectionHeading";
import {
  ADDRESS,
  CONTACT_GOALS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
} from "@/lib/constants";
import { contactFormWhatsAppLink, whatsappLink } from "@/lib/whatsapp";

export function Contact() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [objetivo, setObjetivo] = useState<string>(CONTACT_GOALS[0]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!nome.trim() || !telefone.trim()) return;

    const url = contactFormWhatsAppLink({
      nome: nome.trim(),
      telefone: telefone.trim(),
      objetivo,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <MotionSection id="contato" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            label="Contato"
            title={
              <>
                Vamos <ItalicAccent>conversar</ItalicAccent>?
              </>
            }
            description="Preencha o formulário e abro nosso WhatsApp com a mensagem pronta. Sem cadastro, sem espera no site."
          />

          <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <span className="font-medium text-charcoal">Endereço:</span>
              <br />
              {ADDRESS}
            </p>
            <p>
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
            <p>
              <span className="font-medium text-charcoal">Instagram:</span>{" "}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 rounded text-terracotta underline-offset-2 hover:underline"
              >
                <FaInstagram aria-hidden />
                {INSTAGRAM_HANDLE}
              </a>
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-softer bg-card p-6 shadow-card sm:p-8"
          noValidate
        >
          <div className="space-y-5">
            <div>
              <label
                htmlFor="nome"
                className="mb-2 block text-sm font-medium text-charcoal"
              >
                Nome
              </label>
              <input
                id="nome"
                name="nome"
                type="text"
                required
                autoComplete="name"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="focus-ring w-full rounded-2xl border border-charcoal/10 bg-cream px-4 py-3 text-charcoal placeholder:text-muted/60"
                placeholder="Como posso te chamar?"
              />
            </div>

            <div>
              <label
                htmlFor="telefone"
                className="mb-2 block text-sm font-medium text-charcoal"
              >
                Telefone / WhatsApp
              </label>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                required
                autoComplete="tel"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                className="focus-ring w-full rounded-2xl border border-charcoal/10 bg-cream px-4 py-3 text-charcoal placeholder:text-muted/60"
                placeholder="(51) 99999-9999"
              />
            </div>

            <fieldset>
              <legend className="mb-3 text-sm font-medium text-charcoal">
                O que você busca?
              </legend>
              <div className="flex flex-wrap gap-2">
                {CONTACT_GOALS.map((goal) => {
                  const selected = objetivo === goal;
                  return (
                    <label key={goal} className="cursor-pointer">
                      <input
                        type="radio"
                        name="objetivo"
                        value={goal}
                        checked={selected}
                        onChange={() => setObjetivo(goal)}
                        className="sr-only"
                      />
                      <span
                        className={`inline-flex rounded-full px-4 py-2 text-sm transition-colors ${
                          selected
                            ? "bg-espresso text-cream"
                            : "bg-cream text-charcoal ring-1 ring-charcoal/10 hover:bg-beige"
                        }`}
                      >
                        {goal}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <Button type="submit" variant="accent" className="mt-8 w-full">
            <FaWhatsapp aria-hidden />
            Enviar mensagem
          </Button>
          <p className="mt-3 text-center text-xs text-muted">
            Ao enviar, você será redirecionada(o) para o WhatsApp com a mensagem
            preenchida.
          </p>
        </form>
      </div>
    </MotionSection>
  );
}
