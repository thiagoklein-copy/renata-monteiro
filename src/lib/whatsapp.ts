import { WHATSAPP_BASE } from "./constants";

export function whatsappLink(message?: string): string {
  if (!message) return WHATSAPP_BASE;
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export function serviceWhatsAppLink(serviceName: string): string {
  return whatsappLink(
    `Oi Patrícia! Quero saber mais sobre ${serviceName}`
  );
}

export function contactFormWhatsAppLink(data: {
  nome: string;
  telefone: string;
  objetivo: string;
}): string {
  const message = [
    "Oi Patrícia! Vim pelo site e gostaria de conversar.",
    "",
    `Nome: ${data.nome}`,
    `Telefone/WhatsApp: ${data.telefone}`,
    `Interesse: ${data.objetivo}`,
  ].join("\n");

  return whatsappLink(message);
}
