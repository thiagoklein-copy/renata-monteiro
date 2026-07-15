import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://renatamonteiropsicologa.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Renata Monteiro | Psicóloga em Novo Hamburgo — Terapia TCC presencial e online",
    template: "%s | Renata Monteiro Psicóloga",
  },
  description:
    "Psicóloga clínica em Novo Hamburgo com abordagem Cognitivo-Comportamental (TCC). Atendimento humanizado para adolescentes e adultos, presencial e online. Um lugar seguro para você existir.",
  keywords: [
    "Psicóloga em Novo Hamburgo",
    "Renata Monteiro",
    "Terapia TCC",
    "Psicóloga clínica",
    "Atendimento psicológico online",
    "Terapia cognitivo-comportamental",
  ],
  authors: [{ name: "Renata Monteiro" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Renata Monteiro Psicóloga",
    title:
      "Renata Monteiro | Psicóloga em Novo Hamburgo — Atendimento humanizado",
    description:
      "Atendimento psicológico presencial em Novo Hamburgo e online para todo o Brasil. TCC com acolhimento, leveza e técnica.",
    images: [
      {
        url: "/images/hero-portrait.jpg",
        width: 1200,
        height: 630,
        alt: "Renata Monteiro — Psicóloga Clínica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Renata Monteiro | Psicóloga em Novo Hamburgo",
    description:
      "Um lugar seguro para você existir. Terapia TCC presencial e online.",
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
  name: "Renata Monteiro",
  description:
    "Psicóloga clínica em Novo Hamburgo com abordagem Cognitivo-Comportamental (TCC). Atendimento presencial e online.",
  url: siteUrl,
  telephone: "+5551993883843",
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Tupi, 1303 - Centro",
    addressLocality: "Novo Hamburgo",
    addressRegion: "RS",
    postalCode: "93320-050",
    addressCountry: "BR",
  },
  sameAs: ["https://instagram.com/renatamonteiropsicologa"],
  areaServed: ["Novo Hamburgo", "Canoas", "Brasil"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${dmSans.variable}`}>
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
