import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Ensaios, Laudos e Comissionamento de Sistemas Preventivos Contra Incêndio",
  description:
    "Engenharia consultiva em ensaios técnicos, laudos, inspeções, testes de desempenho e comissionamento de sistemas preventivos contra incêndio. Diagnóstico completo, ART e suporte até a regularização junto ao Corpo de Bombeiros. Atendimento exclusivo B2B.",
  keywords: [
    "ensaios de sistemas preventivos",
    "laudos técnicos",
    "comissionamento de sistemas de incêndio",
    "testes de hidrantes",
    "testes de sprinklers",
    "ensaio de bombas de incêndio",
    "teste de alarme de incêndio",
    "teste de iluminação de emergência",
    "teste de sinalização de emergência",
    "ensaio de GLP",
    "teste de estanqueidade",
    "SPDA",
    "laudo de SPDA",
    "sistema preventivo contra incêndio",
    "PPCI",
    "CBMSC",
    "AVCB",
    "engenharia de segurança contra incêndio",
    "inspeção de sistemas preventivos",
    "regularização de sistemas de incêndio",
    "ensaios industriais B2B",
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
    canonical: "https://www.amgengenharia.eng.br/laudos-e-ensaios",
  },
  openGraph: {
    title:
      "Ensaios, Laudos e Comissionamento de Sistemas Preventivos Contra Incêndio | AMG",
    description:
      "A AMG realiza ensaios técnicos, laudos, inspeções, testes de desempenho e comissionamento de sistemas preventivos contra incêndio, com suporte técnico até a regularização da edificação.",
    url: "https://www.amgengenharia.eng.br/laudos-e-ensaios",
    siteName: "AMG Soluções em Engenharia",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://www.amgengenharia.eng.br/og-image-laudos.jpg",
        width: 1200,
        height: 630,
        alt: "AMG Soluções em Engenharia - Ensaios e Laudos de Sistemas Preventivos Contra Incêndio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Ensaios, Laudos e Comissionamento de Sistemas Preventivos Contra Incêndio | AMG",
    description:
      "Engenharia consultiva em ensaios, laudos e comissionamento de sistemas preventivos. Diagnóstico completo até a regularização.",
    images: ["https://www.amgengenharia.eng.br/og-image-laudos.jpg"],
  },
  verification: {
    google: "seu-codigo-verificacao-google",
  },
  category: "Engenharia de Segurança Contra Incêndio",
  classification: "Business & Industrial",
  referrer: "origin-when-cross-origin",
  other: {
    "google-site-verification": "seu-codigo-verificacao",
    "facebook-domain-verification": "seu-codigo-facebook",
  },
};

export default function LaudosEEnsaiosLayout({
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
            "@id": "https://www.amgengenharia.eng.br/laudos-e-ensaios",
            name: "AMG Soluções em Engenharia - Ensaios e Laudos de Sistemas Preventivos",
            description:
              "Engenharia consultiva especializada em ensaios técnicos, laudos, inspeções, testes de desempenho e comissionamento de sistemas preventivos contra incêndio.",
            url: "https://www.amgengenharia.eng.br/laudos-e-ensaios",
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
              "Ensaios de Sistemas Preventivos Contra Incêndio",
              "Laudos Técnicos",
              "Comissionamento de Sistemas de Incêndio",
              "Inspeção de Sistemas Preventivos",
              "Regularização de PPCI/AVCB",
              "Engenharia de Segurança Contra Incêndio",
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Soluções para Sistemas Preventivos",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Essencial",
                    description:
                      "Inspeção técnica, ensaios obrigatórios, laudos, ART e diagnóstico inicial para pequenas indústrias e centros comerciais.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Operação Segura",
                    description:
                      "Ensaios preventivos completos, diagnóstico, plano de adequações, reensaios e suporte até a regularização.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Engenharia Especializada",
                    description:
                      "Sistemas especiais: sprinklers, GLP, bombas diesel, espuma, pressurização e comissionamento para operações de alta complexidade.",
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
            serviceType: "Ensaios e Laudos de Sistemas Preventivos Contra Incêndio",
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
              name: "Método AMG 360°",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Inspeção e Ensaios",
                    description:
                      "Inspeção técnica, levantamento em campo, ensaios e diagnóstico dos sistemas preventivos.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Laudos e ART",
                    description:
                      "Laudos técnicos, Anotação de Responsabilidade Técnica e plano de correções.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Adequações e Regularização",
                    description:
                      "Execução de adequações, reensaios e suporte técnico até a regularização da edificação.",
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
                name: "Qual a validade dos laudos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A validade varia conforme o sistema avaliado e as exigências do Corpo de Bombeiros (CBMSC). A AMG orienta o cliente sobre os prazos de cada ensaio e pode estruturar um plano de inspeções periódicas para manter a conformidade contínua.",
                },
              },
              {
                "@type": "Question",
                name: "Quem pode emitir os ensaios?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Os ensaios e laudos da AMG são conduzidos por engenheiros habilitados, com emissão de Anotação de Responsabilidade Técnica (ART), garantindo validade técnica e jurídica junto a órgãos fiscalizadores e seguradoras.",
                },
              },
              {
                "@type": "Question",
                name: "Os ensaios atendem às exigências do CBMSC?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. Todos os ensaios e laudos seguem as normas técnicas e os requisitos do Corpo de Bombeiros de Santa Catarina, dando suporte ao processo de regularização de PPCI e emissão de AVCB.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês emitem ART?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. Como empresa de engenharia registrada no CREA, todas as etapas sob responsabilidade da AMG são acompanhadas de ART, garantindo segurança jurídica ao cliente.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês realizam apenas os ensaios?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Não. A AMG realiza o diagnóstico completo dos sistemas preventivos e, quando são identificadas não conformidades, pode assumir todo o processo de adequação, reensaio e regularização.",
                },
              },
              {
                "@type": "Question",
                name: "O que acontece se forem encontradas não conformidades?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A AMG apresenta um diagnóstico técnico das causas, elabora um plano de correções e pode acompanhar ou executar as adequações necessárias até a aprovação em reensaio.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês executam as adequações necessárias?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. A AMG pode conduzir todo o processo de adequação técnica dos sistemas preventivos, desde o projeto até a execução e o reensaio final.",
                },
              },
              {
                "@type": "Question",
                name: "É necessário interromper a operação durante os testes?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Na maioria dos casos, não. Os ensaios são planejados para minimizar o impacto na operação, com cronogramas que respeitam turnos de produção e fluxos logísticos.",
                },
              },
              {
                "@type": "Question",
                name: "Quanto tempo levam os ensaios?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "O prazo varia conforme a quantidade e a complexidade dos sistemas avaliados. Após a visita técnica inicial, a AMG apresenta um cronograma detalhado para cada etapa do processo.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês realizam o comissionamento de sistemas novos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. A AMG realiza o comissionamento de sistemas preventivos recém-instalados, validando o funcionamento real de cada componente antes da entrada em operação.",
                },
              },
              {
                "@type": "Question",
                name: "É possível contratar inspeções preventivas periódicas?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. A AMG estrutura programas de inspeção periódica para manter os sistemas preventivos sempre operacionais e a documentação sempre atualizada.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês atendem auditorias e seguradoras?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. Os laudos e relatórios técnicos da AMG são estruturados para atender auditorias internas, exigências de seguradoras e processos de certificação corporativa.",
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
            "@id": "https://www.amgengenharia.eng.br/laudos-e-ensaios#webpage",
            url: "https://www.amgengenharia.eng.br/laudos-e-ensaios",
            name: "Ensaios, Laudos e Comissionamento de Sistemas Preventivos Contra Incêndio | AMG",
            isPartOf: {
              "@id": "https://www.amgengenharia.eng.br/#website",
            },
            about: {
              "@id": "https://www.amgengenharia.eng.br/#organization",
            },
            description:
              "Engenharia consultiva em ensaios técnicos, laudos, inspeções e comissionamento de sistemas preventivos contra incêndio, com suporte até a regularização.",
            breadcrumb: {
              "@id": "https://www.amgengenharia.eng.br/laudos-e-ensaios#breadcrumb",
            },
            inLanguage: "pt-BR",
            potentialAction: [
              {
                "@type": "ReadAction",
                target: ["https://www.amgengenharia.eng.br/laudos-e-ensaios"],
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
                name: "Ensaios e Laudos de Sistemas Preventivos",
                item: "https://www.amgengenharia.eng.br/laudos-e-ensaios",
              },
            ],
          }),
        }}
      />

      {children}
    </>
  );
}
