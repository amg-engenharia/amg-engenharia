import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
    default: "AMG Soluções em Engenharia | Excelência Industrial",
    template: "%s | AMG Soluções em Engenharia",
  },
  description:
    "AMG Soluções em Engenharia - Excelência em construção civil industrial, infraestrutura e facilities. Transformamos desafios em conquistas com inovação, qualidade e segurança.",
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
    "Joinville",
  ],
  authors: [{ name: "AMG Soluções em Engenharia" }],
  creator: "AMG Soluções em Engenharia",
  metadataBase: new URL("https://amgsolucoes.com.br"),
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
    url: "https://amgsolucoes.com.br",
    siteName: "AMG Soluções em Engenharia",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AMG Soluções em Engenharia",
    description: "Excelência em construção civil industrial e infraestrutura",
  },
  verification: {
    google: "seu-codigo-google",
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
              "@id": "https://amgsolucoes.com.br/#organization",
              name: "AMG Soluções em Engenharia",
              alternateName: "AMG Engenharia",
              url: "https://amgsolucoes.com.br",
              logo: "https://amgsolucoes.com.br/logo-amg.png",
              description:
                "Excelência em construção civil industrial, infraestrutura e facilities. Especialistas em adequações normativas.",
              address: {
                "@type": "PostalAddress",
                addressCountry: "BR",
                addressRegion: "SC",
                addressLocality: "Joinville",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+554799700333",
                contactType: "sales",
                availableLanguage: ["Portuguese"],
              },
              sameAs: [
                "https://www.linkedin.com/company/amg-solucoes-em-engenharia",
                "https://www.instagram.com/amgengenharia",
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
              "@id": "https://amgsolucoes.com.br/#website",
              url: "https://amgsolucoes.com.br",
              name: "AMG Soluções em Engenharia",
              description:
                "Excelência em construção civil industrial e infraestrutura",
              publisher: {
                "@id": "https://amgsolucoes.com.br/#organization",
              },
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate:
                    "https://amgsolucoes.com.br/search?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
