import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engenharia de Infraestrutura Industrial | AMG Soluções em Engenharia",
  description:
    "Evolua seu espaço industrial sem interromper a produtividade. Soluções completas em reformas, ampliações, adequações normativas (NR-10, NR-13, NR-18, NR-35) e facilities. Especialistas em galpões, indústrias e logística. Atendimento B2B - não residencial.",
  keywords: [
    "engenharia industrial",
    "infraestrutura industrial",
    "reforma de galpão",
    "adequação NR-35",
    "adequação NR-13",
    "instalação linha de vida",
    "manutenção industrial",
    "facilities industrial",
    "obra com fábrica em operação",
    "mezanino industrial",
    "recuperação de piso industrial",
    "estanqueidade telhado",
    "PPCI",
    "CBMSC",
    "ART engenharia",
    "Santa Catarina",
    "Joinville",
  ],
  authors: [{ name: "AMG Soluções em Engenharia" }],
  creator: "AMG Soluções em Engenharia",
  publisher: "AMG Soluções em Engenharia",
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
  alternates: {
    canonical: "https://amgsolucoes.com.br/infraestrutura-industrial",
  },
  openGraph: {
    title: "Engenharia de Infraestrutura Industrial | AMG Soluções",
    description:
      "Evolua seu espaço sem interromper a produtividade. Reformas, ampliações e adequações normativas para indústrias, armazéns e logística.",
    url: "https://amgsolucoes.com.br/infraestrutura-industrial",
    siteName: "AMG Soluções em Engenharia",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://amgsolucoes.com.br/og-image-infraestrutura.jpg",
        width: 1200,
        height: 630,
        alt: "AMG Soluções em Engenharia - Infraestrutura Industrial",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engenharia de Infraestrutura Industrial | AMG Soluções",
    description:
      "Evolua seu espaço industrial sem parar sua produção. Especialistas em adequações normativas e facilities.",
    images: ["https://amgsolucoes.com.br/og-image-infraestrutura.jpg"],
  },
  verification: {
    google: "seu-codigo-verificacao-google",
  },
  category: "Engenharia Industrial",
  classification: "Business & Industrial",
  referrer: "origin-when-cross-origin",
  other: {
    "google-site-verification": "seu-codigo-verificacao",
    "facebook-domain-verification": "seu-codigo-facebook",
  },
};

export default function InfraestruturaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Structured Data - LocalBusiness */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://amgsolucoes.com.br/infraestrutura-industrial",
            name: "AMG Soluções em Engenharia - Infraestrutura Industrial",
            description:
              "Engenharia de infraestrutura industrial: reformas, ampliações, adequações normativas e facilities. Especialistas em continuidade operacional.",
            url: "https://amgsolucoes.com.br/infraestrutura-industrial",
            telephone: "+554799700333",
            email: "contato@amgsolucoes.com.br",
            address: {
              "@type": "PostalAddress",
              addressCountry: "BR",
              addressRegion: "SC",
              addressLocality: "Joinville",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: "-26.3044",
              longitude: "-48.8487",
            },
            image: "https://amgsolucoes.com.br/logo-amg.png",
            logo: "https://amgsolucoes.com.br/logo-amg.png",
            priceRange: "$$$",
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "08:00",
                closes: "18:00",
              },
            ],
            areaServed: [
              {
                "@type": "State",
                name: "Santa Catarina",
              },
              {
                "@type": "State",
                name: "Paraná",
              },
              {
                "@type": "State",
                name: "Rio Grande do Sul",
              },
            ],
            serviceType: [
              "Engenharia de Infraestrutura Industrial",
              "Reformas Industriais",
              "Adequação Normativa",
              "Facilities Industrial",
              "Manutenção Industrial",
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Serviços de Infraestrutura Industrial",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Care - Manutenção e Ativos",
                    description:
                      "Telhados, pisos, pintura e manutenções preventivas programadas",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Evolution - Layout e Expansão",
                    description: "Mezaninos, novas linhas, ampliações de galpões",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Compliance - Segurança e Normas",
                    description: "NR-35, NR-13, PPCI, CBMSC, laudos e ART",
                  },
                },
              ],
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "150",
              bestRating: "5",
            },
            review: [
              {
                "@type": "Review",
                author: {
                  "@type": "Person",
                  name: "Carlos Mendes",
                },
                reviewRating: {
                  "@type": "Rating",
                  ratingValue: "5",
                },
                reviewBody:
                  "A AMG modernizou nossa unidade fabril completamente. Reduzimos paradas em 70% em apenas 6 meses.",
              },
            ],
          }),
        }}
      />

      {/* Structured Data - Service */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Engenharia de Infraestrutura Industrial",
            provider: {
              "@type": "LocalBusiness",
              name: "AMG Soluções em Engenharia",
              telephone: "+554799700333",
              url: "https://amgsolucoes.com.br",
            },
            areaServed: {
              "@type": "GeoCircle",
              geoMidpoint: {
                "@type": "GeoCoordinates",
                latitude: "-26.3044",
                longitude: "-48.8487",
              },
              geoRadius: "500",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Ecossistema de Serviços AMG",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Adaptação e Evolução",
                    description:
                      "Alterações de layout fabril, mezaninos metálicos, ampliações de galpões",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Manutenção e Recuperação",
                    description:
                      "Estanqueidade de coberturas, pisos de alta resistência, proteção anticorrosiva",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Sistemas de Segurança e Utilidades",
                    description: "Linhas de Vida NR-35, NR-13, redes de utilidades",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Adequação Normativa",
                    description: "PPCI, CBMSC, normas sanitárias, acessibilidade",
                  },
                },
              ],
            },
          }),
        }}
      />

      {/* Structured Data - FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Quais tipos de serviços de infraestrutura a AMG realiza?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Nossa expertise abrange todo o ecossistema industrial: reformas e ampliações estruturais, adequação de layouts fabris, recuperação de pisos de alta resistência, sistemas de linha de vida (NR-35), inspeção de vasos de pressão (NR-13), redes de utilidades (ar comprimido/gás) e adequações de PPCI. Atendemos galpões, indústrias, transportadoras e comércios de grande porte.",
                },
              },
              {
                "@type": "Question",
                name: "A AMG atende reformas residenciais ou prediais comuns?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Não. Nosso foco é estritamente industrial, comercial de grande porte e logístico. Somos especialistas nas exigências e normas de segurança (NRs) que esses ambientes exigem. Não realizamos serviços em residências ou condomínios residenciais.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês trabalham com o estabelecimento em operação?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. Nossa metodologia de planejamento permite trabalhar em paralelo à sua produção, garantindo segurança para seus colaboradores e zero interrupção no fluxo de carga. Realizamos isolamento de poeira e ruído.",
                },
              },
              {
                "@type": "Question",
                name: "O serviço inclui a emissão de ART?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. Como empresa de engenharia registrada no CREA, todas as nossas intervenções são acompanhadas da Anotação de Responsabilidade Técnica (ART), garantindo sua proteção jurídica.",
                },
              },
              {
                "@type": "Question",
                name: "Qual a área de atendimento da AMG?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Atuamos predominantemente na região Sul (SC, PR, RS) com capacidade de mobilização nacional para projetos de grande porte.",
                },
              },
              {
                "@type": "Question",
                name: "Qual o prazo de mobilização para início das obras?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Após aprovação da proposta e emissão da ART, nossa equipe está mobilizada em até 7 dias úteis. Para emergências temos protocolos acelerados.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês executam trabalhos em altura e espaço confinado?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim, nossas equipes são certificadas para trabalhos em altura (NR-35) e operações em espaços confinados (NR-33), com todos os equipamentos de segurança certificados.",
                },
              },
            ],
          }),
        }}
      />

      {/* Structured Data - WebPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id":
              "https://amgsolucoes.com.br/infraestrutura-industrial#webpage",
            url: "https://amgsolucoes.com.br/infraestrutura-industrial",
            name: "Engenharia de Infraestrutura Industrial | AMG Soluções",
            isPartOf: {
              "@id": "https://amgsolucoes.com.br/#website",
            },
            about: {
              "@id": "https://amgsolucoes.com.br/#organization",
            },
            description:
              "Evolua seu espaço industrial sem interromper a produtividade. Soluções em reformas, ampliações e adequações normativas.",
            breadcrumb: {
              "@id":
                "https://amgsolucoes.com.br/infraestrutura-industrial#breadcrumb",
            },
            inLanguage: "pt-BR",
            potentialAction: [
              {
                "@type": "ReadAction",
                target: [
                  "https://amgsolucoes.com.br/infraestrutura-industrial",
                ],
              },
            ],
          }),
        }}
      />

      {/* Structured Data - BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://amgsolucoes.com.br",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Infraestrutura Industrial",
                item: "https://amgsolucoes.com.br/infraestrutura-industrial",
              },
            ],
          }),
        }}
      />

      {children}
    </>
  );
}
