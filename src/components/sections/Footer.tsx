import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { CRP_PLACEHOLDER, INSTAGRAM_URL, NAV_LINKS } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-charcoal/8 bg-beige/40 pb-10 pt-16">
      <div className="container-page grid gap-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl text-charcoal">Patrícia Vale</p>
          <p className="mt-2 text-sm text-muted">
            Psicóloga Clínica · {CRP_PLACEHOLDER}
          </p>
        </div>

        <nav aria-label="Rodapé" className="flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring w-fit rounded text-sm text-charcoal/80 hover:text-charcoal"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#servicos"
            className="focus-ring w-fit rounded text-sm text-charcoal/80 hover:text-charcoal"
          >
            Serviços
          </a>
        </nav>

        <div>
          <p className="mb-3 text-sm font-medium text-charcoal">Redes</p>
          <div className="flex items-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Patrícia Vale"
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-charcoal shadow-card transition-colors hover:text-terracotta"
            >
              <FaInstagram className="h-5 w-5" aria-hidden />
            </a>
            <a
              href={whatsappLink(
                "Oi Patrícia! Gostaria de agendar uma consulta."
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da Patrícia Vale"
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream text-whatsapp shadow-card transition-colors hover:brightness-95"
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden />
            </a>
          </div>
        </div>
      </div>

      <div className="container-page mt-12 border-t border-charcoal/8 pt-6">
        <p className="text-center text-xs text-muted sm:text-sm">
          © 2026 Patrícia Vale Psicóloga. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
