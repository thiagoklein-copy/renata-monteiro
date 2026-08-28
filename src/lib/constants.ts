export const WHATSAPP_NUMBER = "5551996403428";
export const WHATSAPP_DISPLAY = "(51) 99640-3428";
export const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

export const INSTAGRAM_HANDLE = "@psi_patriciavale";
export const INSTAGRAM_URL = "https://instagram.com/psi_patriciavale";

export const ADDRESS =
  "Av. Getúlio Vargas, 4831 - Centro, Canoas - RS, 92020-333";
export const ADDRESS_SHORT = "Av. Getúlio Vargas, 4831, Centro, Canoas";

export const CRP_PLACEHOLDER = "CRP [adicionar número]";

export const GOOGLE_RATING = "5,0";
export const GOOGLE_REVIEWS_COUNT = 28;

export const HOURS = {
  weekdays: "Segunda a sexta: 9h às 20h",
  saturday: "Sábado: 9h às 16h",
  sunday: "Domingo: Fechado",
} as const;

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
      "Sessões presenciais ou online para ansiedade, luto, traumas, insegurança e momentos de transição, com abordagem TCC.",
    icon: "adult" as const,
  },
  {
    id: "adolescente-idoso",
    title: "Atendimento Individual — Adolescentes e Idosos",
    description:
      "Um espaço seguro e acolhedor para adolescentes e idosos se expressarem e desenvolverem novos caminhos emocionais.",
    icon: "teen" as const,
  },
  {
    id: "juridica",
    title: "Psicologia Jurídica",
    description:
      "Atuação especializada em processos que envolvem avaliação e acompanhamento psicológico no âmbito jurídico.",
    icon: "legal" as const,
  },
  {
    id: "oncologica",
    title: "Psicologia Hospitalar Oncológica e Cuidados Paliativos",
    description:
      "Suporte emocional especializado para pacientes e famílias em contextos oncológicos e de cuidados paliativos.",
    icon: "oncology" as const,
  },
] as const;

export const CONTACT_GOALS = [
  "Terapia individual — adulto",
  "Terapia individual — adolescente/idoso",
  "Psicologia jurídica",
  "Psicologia hospitalar/oncológica",
  "Outro",
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Profissional maravilhosa, fez muita diferença na minha vida! Super recomendo.",
    author: "Paula B.",
  },
  {
    quote:
      "Excelente profissional! Uma pessoa de alto-astral, com uma energia muito positiva e contagiante. Tem a capacidade de acolher, motivar e fortalecer quem está a seu redor.",
    author: "Ana Célia B.",
  },
  {
    quote:
      "É uma psicóloga ética, acolhedora e muito comprometida com a qualidade do cuidado que oferece.",
    author: "Ana Paula de B.",
  },
  {
    quote:
      "Excelente profissional! Muito qualificada, atenciosa e acolhedora. Demonstra grande conhecimento técnico, escuta com empatia e conduz cada atendimento com ética e sensibilidade.",
    author: "Cintia R.",
  },
  {
    quote:
      "Um ser humano incrível, com coração gigante e sempre pronta a ajudar, nos ouvir e aconselhar.",
    author: "Araci N.",
  },
  {
    quote:
      "Ótima profissional, atende com amor e profissionalismo, procura entender e auxiliar da melhor maneira cada paciente.",
    author: "Tainara L.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Como funciona a primeira sessão?",
    answer:
      "A primeira sessão é um momento de acolhimento. Você conta o que trouxe até aqui, no seu tempo, e eu escuto com atenção — sem pressa e sem julgamento. Juntos(as), entendemos se faz sentido caminharmos juntos(as) e como esse processo pode te apoiar.",
  },
  {
    question: "O atendimento é presencial ou online?",
    answer:
      "Os dois. Atendo presencialmente em Canoas (Av. Getúlio Vargas, 4831 — Centro) e também online para todo o Brasil. Você escolhe o formato que se encaixa melhor na sua rotina.",
  },
  {
    question: "Qual a abordagem terapêutica utilizada?",
    answer:
      "Trabalho com a Terapia Cognitivo-Comportamental (TCC): uma abordagem baseada em evidências, focada em compreender pensamentos, emoções e comportamentos — e construir, com técnica e responsabilidade, caminhos mais saudáveis no dia a dia.",
  },
  {
    question: "Atende adolescentes e idosos?",
    answer:
      "Sim. Ofereço um espaço seguro para adolescentes e idosos se expressarem, entenderem o que sentem e desenvolverem novos caminhos emocionais, com respeito à singularidade de cada fase da vida.",
  },
  {
    question: "Como agendar uma consulta?",
    answer:
      "É simples: me chama no WhatsApp pelo botão abaixo, conta um pouco do que está vivendo e conversamos sobre horários disponíveis — presencial ou online. Sem burocracia, sem complicação.",
  },
] as const;
