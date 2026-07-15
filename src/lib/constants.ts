export const WHATSAPP_NUMBER = "5551993883843";
export const WHATSAPP_DISPLAY = "(51) 99388-3843";
export const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

export const INSTAGRAM_HANDLE = "@renatamonteiropsicologa";
export const INSTAGRAM_URL = "https://instagram.com/renatamonteiropsicologa";

export const ADDRESS =
  "R. Tupi, 1303 - Centro, Novo Hamburgo - RS, 93320-050";
export const ADDRESS_SHORT = "R. Tupi, 1303, Centro, Novo Hamburgo";

export const CRP_PLACEHOLDER = "CRP [adicionar número]";

export const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#como-funciona", label: "Como Funciono" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
] as const;

export const SERVICES = [
  {
    id: "adulto",
    title: "Atendimento Individual — Adultos",
    description:
      "Sessões semanais ou quinzenais, presenciais ou online, para ansiedade, autoestima, relacionamentos, luto e momentos de transição.",
    icon: "adult" as const,
  },
  {
    id: "adolescente",
    title: "Atendimento Individual — Adolescentes",
    description:
      "Um espaço seguro para adolescentes se expressarem, entenderem suas emoções e desenvolverem autonomia.",
    icon: "teen" as const,
  },
  {
    id: "supervisao",
    title: "Supervisão Clínica",
    description:
      "Supervisão individual ou em grupo para psicólogos(as) e estudantes em formação na abordagem Cognitivo-Comportamental.",
    icon: "supervision" as const,
  },
  {
    id: "grupos",
    title: "Grupos de Estudo e Palestras",
    description:
      "Encontros e formações sobre saúde mental, TCC e desenvolvimento pessoal, para grupos e instituições.",
    icon: "groups" as const,
  },
] as const;

export const CONTACT_GOALS = [
  "Terapia individual — adulto",
  "Terapia individual — adolescente",
  "Supervisão clínica",
  "Grupos/palestras",
  "Outro",
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "A Renata é uma super profissional, empática, e uma pessoa que passa muita confiança e me faz sentir à vontade nas nossas sessões.",
    author: "Jordana A.",
  },
  {
    quote:
      "A Rê é tão maravilhosa como profissional quanto pessoa! Acolhe só com o olhar! Humana, ética e muito comprometida!",
    author: "Mirela M.",
  },
  {
    quote:
      "Excelente profissional! Ética, afetiva e preocupada! Sorte de quem é cuidado pela Rê.",
    author: "Pâmela T.",
  },
  {
    quote:
      "Profissional extremamente qualificada, acolhe o paciente de forma única. Tem doçura, leveza e empatia. É mais que uma psicóloga, é uma luz na vida dos pacientes.",
    author: "Janice M.",
  },
  {
    quote:
      "Excelente profissional, ética e comprometida no cuidado com o outro. Melhor lugar para encontrar acolhimento e cuidado.",
    author: "Paola F.",
  },
  {
    quote: "Um lugar com boas energias e que traz sossego.",
    author: "Dimitri F.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Como funciona a primeira sessão?",
    answer:
      "A primeira conversa é um momento de acolhimento. Você conta o que trouxe até aqui, no seu tempo, e eu escuto com atenção — sem pressa e sem julgamento. Juntas(os), entendemos se faz sentido caminharmos juntas(os) e como esse processo pode te apoiar.",
  },
  {
    question: "O atendimento é presencial ou online?",
    answer:
      "Os dois. Atendo presencialmente em Novo Hamburgo (R. Tupi, 1303 — Centro) e também online para todo o Brasil. Você escolhe o formato que se encaixa melhor na sua rotina.",
  },
  {
    question: "Qual a abordagem terapêutica utilizada?",
    answer:
      "Trabalho com a Terapia Cognitivo-Comportamental (TCC): uma abordagem baseada em evidências, focada em compreender pensamentos, emoções e comportamentos — e construir, com leveza e técnica, caminhos mais saudáveis no dia a dia.",
  },
  {
    question: "Atende adolescentes?",
    answer:
      "Sim. Ofereço um espaço seguro para adolescentes se expressarem, entenderem o que sentem e desenvolverem autonomia, com respeito à singularidade de cada fase.",
  },
  {
    question: "Como agendar uma consulta?",
    answer:
      "É simples: me chama no WhatsApp, conta um pouco do que está vivendo e conversamos sobre horários disponíveis — presencial ou online. Sem burocracia, sem complicação.",
  },
] as const;
