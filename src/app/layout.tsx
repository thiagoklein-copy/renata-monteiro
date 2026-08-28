import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://psicologapatriciavale.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Patrícia Vale | Psicóloga em Canoas — Terapia TCC presencial e online",
    template: "%s | Patrícia Vale Psicóloga",
  },
  description:
    "Psicóloga clínica em Canoas com abordagem Cognitivo-Comportamental (TCC). Atendimento acolhedor para adolescentes, adultos e idosos, presencial e online. Um espaço seguro para você ser ouvido.",
  keywords: [
    "Psicóloga em Canoas",
    "Patrícia Vale",
    "Terapia TCC",
    "Psicóloga clínica",
    "Atendimento psicológico online",
    "Terapia cognitivo-comportamental",
    "Psicologia Jurídica",
  ],
  authors: [{ name: "Patrícia Vale" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Patrícia Vale Psicóloga",
    title:
      "Patrícia Vale | Psicóloga em Canoas — Atendimento acolhedor e responsável",
    description:
      "Atendimento psicológico presencial em Canoas e online para todo o Brasil. TCC com acolhimento, ética e responsabilidade.",
    images: [
      {
        url: "/images/hero-portrait.jpg",
        width: 1200,
        height: 630,
        alt: "Patrícia Vale — Psicóloga Clínica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Patrícia Vale | Psicóloga em Canoas",
    description:
      "Um espaço seguro para você ser ouvido. Terapia TCC presencial e online.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Psychologist",
  name: "Patrícia Vale",
  description:
    "Psicóloga clínica em Canoas com abordagem Cognitivo-Comportamental (TCC). Atendimento presencial e online para adolescentes, adultos e idosos.",
  url: siteUrl,
  telephone: "+5551996403428",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Getúlio Vargas, 4831 - Centro",
    addressLocality: "Canoas",
    addressRegion: "RS",
    postalCode: "92020-333",
    addressCountry: "BR",
  },
  sameAs: ["https://instagram.com/psi_patriciavale"],
  areaServed: ["Canoas", "Brasil"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "28",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-cream font-sans text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
