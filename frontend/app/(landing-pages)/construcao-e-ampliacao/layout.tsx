import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galpão Pré-moldado e Industrial Turn Key em SC: Projeto, Obra e Licenças",
  description:
    "Engenharia consultiva para construção de galpões industriais, centros logísticos, ampliações industriais e empreendimentos Built to Suit (BTS). Projeto, licenciamento, execução e entrega Turn Key coordenados por uma única engenharia. Atendimento exclusivo B2B.",
  keywords: [
    "galpão pré-moldado",
    "galpão pré-fabricado",
    "construção de galpão pré-moldado",
    "construção de galpões industriais",
    "construção de centros logísticos",
    "galpão industrial",
    "construção industrial",
    "ampliação de galpões",
    "ampliação industrial",
    "engenharia para galpões industriais",
    "construção turn key",
    "turn key industrial",
    "built to suit",
    "BTS",
    "centro de distribuição",
    "galpão logístico",
    "projeto de galpão industrial",
    "piso industrial",
    "pré-moldado para galpões",
    "estrutura metálica para galpões",
    "engenharia civil industrial",
    "empreendimento industrial",
    "construção B2B",
    "infraestrutura industrial",
    "Santa Catarina",
    "Blumenau",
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
    canonical: "https://www.amgengenharia.eng.br/construcao-e-ampliacao",
  },
  openGraph: {
    title:
      "Construção de Galpões Industriais e Centros Logísticos Turn Key | AMG",
    description:
      "A AMG desenvolve e entrega galpões industriais, centros logísticos e ampliações industriais em regime Turn Key, coordenando todas as disciplinas da obra — da viabilidade técnica à entrega das chaves.",
    url: "https://www.amgengenharia.eng.br/construcao-e-ampliacao",
    siteName: "AMG Soluções em Engenharia",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://www.amgengenharia.eng.br/og-image-construcao.jpg",
        width: 1200,
        height: 630,
        alt: "AMG Soluções em Engenharia - Construção de Galpões Industriais e Centros Logísticos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Construção de Galpões Industriais e Centros Logísticos Turn Key | AMG",
    description:
      "Engenharia consultiva Turn Key para galpões industriais, centros logísticos e ampliações. Da viabilidade à entrega das chaves.",
    images: ["https://www.amgengenharia.eng.br/og-image-construcao.jpg"],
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

export default function ConstrucaoEAmpliacaoLayout({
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
            "@id": "https://www.amgengenharia.eng.br/construcao-e-ampliacao",
            name: "AMG Soluções em Engenharia - Construção Industrial Turn Key",
            description:
              "Engenharia consultiva especializada em construção de galpões industriais, centros logísticos, ampliações industriais e empreendimentos Built to Suit (BTS), em regime Turn Key.",
            url: "https://www.amgengenharia.eng.br/construcao-e-ampliacao",
            telephone: "+554799700333",
            email: "amg@amgengenharia.eng.br",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Av. Martin Luther, 111 – Sala 405 – Victor Konder",
              postalCode: "89030-012",
              addressCountry: "BR",
              addressRegion: "SC",
              addressLocality: "Blumenau",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: "-26.9194",
              longitude: "-49.0661",
            },
            image: "https://www.amgengenharia.eng.br/logo-amg.svg",
            logo: "https://www.amgengenharia.eng.br/logo-amg.svg",
            priceRange: "$$$",
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                ],
                opens: "08:00",
                closes: "18:00",
              },
            ],
            areaServed: [
              { "@type": "State", name: "Santa Catarina" },
              { "@type": "State", name: "Paraná" },
              { "@type": "State", name: "Rio Grande do Sul" },
            ],
            serviceType: [
              "Construção de Galpões Industriais",
              "Construção de Centros Logísticos",
              "Ampliação Industrial",
              "Empreendimentos Turn Key",
              "Built to Suit (BTS)",
              "Engenharia Civil Industrial",
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Soluções para Empreendimentos Industriais",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Business",
                    description:
                      "Implantação de centros de distribuição, depósitos e operações logísticas em regime Turn Key.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Industrial",
                    description:
                      "Infraestrutura completa para indústrias, expansões fabris e novas linhas de produção.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Engenharia Especializada",
                    description:
                      "Coordenação multidisciplinar para operações de cold chain, farmacêuticas, químicas e alimentícias.",
                  },
                },
              ],
            },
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
            serviceType: "Construção Industrial Turn Key",
            provider: {
              "@type": "LocalBusiness",
              name: "AMG Soluções em Engenharia",
              telephone: "+554799700333",
              url: "https://www.amgengenharia.eng.br",
            },
            areaServed: {
              "@type": "GeoCircle",
              geoMidpoint: {
                "@type": "GeoCoordinates",
                latitude: "-26.9194",
                longitude: "-49.0661",
              },
              geoRadius: "500",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Empreendimento Completo AMG",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Estudo de Viabilidade e Projetos",
                    description:
                      "Estudo de viabilidade, projeto arquitetônico, projetos complementares, compatibilização BIM e licenciamento.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Execução da Obra",
                    description:
                      "Terraplenagem, fundações, estrutura, cobertura, fechamentos, piso industrial e instalações.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Entrega Turn Key",
                    description:
                      "PPCI, GLP, utilidades, urbanização, acabamentos, comissionamento e entrega das chaves.",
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
                name: "Qual a diferença entre contratar a AMG e contratar diretamente um fabricante de pré-moldados?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Um fabricante de pré-moldados fornece e monta uma estrutura. A AMG assume a responsabilidade técnica pelo empreendimento completo: projeto, licenciamento, terraplenagem, fundações, estrutura, instalações, PPCI e entrega das chaves, definindo a tecnologia construtiva mais adequada para cada caso.",
                },
              },
              {
                "@type": "Question",
                name: "A AMG executa apenas o projeto?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Não. A AMG desenvolve o projeto e também coordena a execução completa da obra, incluindo todas as disciplinas e fornecedores envolvidos, até a entrega técnica do empreendimento.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês entregam o empreendimento completo?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. A AMG coordena todo o empreendimento: estudo de viabilidade, projetos, licenciamento, terraplenagem, fundações, estrutura, cobertura, instalações, PPCI, urbanização, acabamentos, comissionamento e entrega das chaves.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês trabalham em regime Turn Key?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. O regime Turn Key é a forma mais comum de contratação junto à AMG: o cliente recebe o empreendimento pronto para operar, com uma única engenharia responsável por todas as etapas.",
                },
              },
              {
                "@type": "Question",
                name: "É possível ampliar um galpão existente?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. A AMG desenvolve projetos de ampliação industrial considerando a estrutura existente, a operação em curso e a integração com futuras expansões.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês desenvolvem projetos Built to Suit (BTS)?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. A AMG desenvolve empreendimentos Built to Suit sob medida para a operação do cliente, desde a viabilidade até a entrega das chaves.",
                },
              },
              {
                "@type": "Question",
                name: "Quem é responsável pelos licenciamentos e a AMG emite ART?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A AMG é responsável pela coordenação de todos os licenciamentos necessários e emite Anotação de Responsabilidade Técnica (ART) como empresa de engenharia registrada, garantindo segurança jurídica ao cliente.",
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
            "@id": "https://www.amgengenharia.eng.br/construcao-e-ampliacao#webpage",
            url: "https://www.amgengenharia.eng.br/construcao-e-ampliacao",
            name: "Construção de Galpões Industriais e Centros Logísticos Turn Key | AMG",
            isPartOf: {
              "@id": "https://www.amgengenharia.eng.br/#website",
            },
            about: {
              "@id": "https://www.amgengenharia.eng.br/#organization",
            },
            description:
              "Engenharia consultiva para construção de galpões industriais, centros logísticos e ampliações industriais em regime Turn Key.",
            breadcrumb: {
              "@id":
                "https://www.amgengenharia.eng.br/construcao-e-ampliacao#breadcrumb",
            },
            inLanguage: "pt-BR",
            potentialAction: [
              {
                "@type": "ReadAction",
                target: ["https://www.amgengenharia.eng.br/construcao-e-ampliacao"],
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
                item: "https://www.amgengenharia.eng.br",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Construção e Ampliação Industrial",
                item: "https://www.amgengenharia.eng.br/construcao-e-ampliacao",
              },
            ],
          }),
        }}
      />

      {children}
    </>
  );
}
