import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AMG Soluções em Engenharia | Galpões, infraestrutura industrial e PPCI em SC",
    template: "%s | AMG Soluções em Engenharia",
  },
  description:
    "Engenharia civil industrial em Blumenau (SC): construção e ampliação de galpões, infraestrutura industrial, PPCI, laudos e ensaios técnicos e qualificação térmica. Mais de 150 empresas atendidas.",
  keywords: [
    "AMG Engenharia",
    "construção civil industrial",
    "engenharia industrial",
    "infraestrutura industrial",
    "facilities industrial",
    "adequação normativa",
    "NR-35",
    "NR-13",
    "Santa Catarina",
    "Blumenau",
  ],
  authors: [{ name: "AMG Soluções em Engenharia" }],
  creator: "AMG Soluções em Engenharia",
  metadataBase: new URL("https://www.amgengenharia.eng.br"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "AMG Soluções em Engenharia | Excelência Industrial",
    description:
      "Excelência em construção civil industrial, infraestrutura e facilities. Transformamos desafios em conquistas.",
    url: "https://www.amgengenharia.eng.br",
    siteName: "AMG Soluções em Engenharia",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AMG Soluções em Engenharia",
    description: "Excelência em construção civil industrial e infraestrutura",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-hidden`}
    >
      <head>
        {/* Schema.org - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://www.amgengenharia.eng.br/#organization",
              name: "AMG Soluções em Engenharia",
              alternateName: "AMG Engenharia",
              url: "https://www.amgengenharia.eng.br",
              logo: "https://www.amgengenharia.eng.br/logo-amg.svg",
              description:
                "Excelência em construção civil industrial, infraestrutura e facilities. Especialistas em adequações normativas.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Av. Martin Luther, 111 – Sala 405 – Victor Konder",
                postalCode: "89030-012",
                addressCountry: "BR",
                addressRegion: "SC",
                addressLocality: "Blumenau",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+554799700333",
                contactType: "sales",
                availableLanguage: ["Portuguese"],
              },
              sameAs: [
                "https://www.instagram.com/amgsolucoesemengenharia/",
                "https://www.linkedin.com/company/amg-solu%C3%A7%C3%B5es-em-engenharia/",
                "https://www.facebook.com/profile.php?id=100078754160251",
              ],
            }),
          }}
        />

        {/* Schema.org - WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://www.amgengenharia.eng.br/#website",
              url: "https://www.amgengenharia.eng.br",
              name: "AMG Soluções em Engenharia",
              description:
                "Excelência em construção civil industrial e infraestrutura",
              publisher: {
                "@id": "https://www.amgengenharia.eng.br/#organization",
              },
            }),
          }}
        />
      </head>
      <GoogleTagManager gtmId="GTM-THXMB3HN" />
      <body className="min-h-full flex flex-col overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
