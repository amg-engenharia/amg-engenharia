import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Qualificação Térmica de Ambientes Climatizados, Refrigerados e Congelados",
  description:
    "Engenharia especializada em Qualificação Térmica e Mapeamento Térmico para ambientes climatizados, câmaras frias e cadeia do frio. Estudos conforme RDC 430/653, sensores calibrados RBC/Inmetro e suporte técnico para auditorias. Atendimento B2B.",
  keywords: [
    "qualificação térmica",
    "mapeamento térmico",
    "diagnóstico térmico",
    "monitoramento de temperatura",
    "qualificação de câmaras frias",
    "qualificação de armazéns climatizados",
    "MKT",
    "média cinética de temperatura",
    "RDC 430",
    "RDC 653",
    "ANVISA",
    "cadeia do frio",
    "cold chain",
    "sensores calibrados RBC",
    "boas práticas de armazenagem",
    "engenharia de validação",
    "estudos de estabilidade térmica",
    "qualificação de ambientes controlados",
    "estudos térmicos para indústrias",
    "qualificação térmica B2B",
    "qualificação térmica para indústrias farmacêuticas",
    "qualificação térmica para centros de distribuição",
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
    canonical: "https://www.amgengenharia.eng.br/qualificacao-termica",
  },
  openGraph: {
    title:
      "Qualificação Térmica de Ambientes Climatizados, Refrigerados e Congelados | AMG",
    description:
      "A AMG conduz todo o processo de Qualificação Térmica: planejamento do estudo, monitoramento, tratamento estatístico, interpretação de engenharia e suporte para auditorias.",
    url: "https://www.amgengenharia.eng.br/qualificacao-termica",
    siteName: "AMG Soluções em Engenharia",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://www.amgengenharia.eng.br/og-image-qualificacao-termica.jpg",
        width: 1200,
        height: 630,
        alt: "AMG Soluções em Engenharia - Qualificação Térmica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Qualificação Térmica de Ambientes Climatizados, Refrigerados e Congelados | AMG",
    description:
      "Engenharia especializada em Qualificação Térmica: do planejamento do estudo ao suporte técnico para auditorias.",
    images: ["https://www.amgengenharia.eng.br/og-image-qualificacao-termica.jpg"],
  },
  verification: {
    google: "seu-codigo-verificacao-google",
  },
  category: "Engenharia de Validação",
  classification: "Business & Industrial",
  referrer: "origin-when-cross-origin",
  other: {
    "google-site-verification": "seu-codigo-verificacao",
    "facebook-domain-verification": "seu-codigo-facebook",
  },
};

export default function QualificacaoTermicaLayout({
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
            "@id": "https://www.amgengenharia.eng.br/qualificacao-termica",
            name: "AMG Soluções em Engenharia - Qualificação Térmica",
            description:
              "Engenharia especializada em Qualificação Térmica e Mapeamento Térmico de ambientes climatizados, refrigerados e congelados, com estudos conforme RDC 430/653 e suporte técnico para auditorias.",
            url: "https://www.amgengenharia.eng.br/qualificacao-termica",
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
              "Qualificação Térmica",
              "Mapeamento Térmico",
              "Qualificação de Câmaras Frias",
              "Estudos de Estabilidade Térmica",
              "Engenharia de Validação",
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Soluções em Qualificação Térmica",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Logística",
                    description:
                      "Qualificação térmica, distribuição estratégica de sensores e relatório técnico para operadores logísticos e centros de distribuição.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Pharma & Health",
                    description:
                      "Estudos conforme RDC 430 e RDC 653, MKT, desvio padrão e diagnóstico 360° para laboratórios, farmacêuticas e hospitais.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Cold Chain",
                    description:
                      "Estudos em temperaturas negativas, recovery test e simulação de carga máxima para medicamentos termolábeis, vacinas e biológicos.",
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
            serviceType: "Qualificação Térmica de Ambientes Controlados",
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
              name: "Processo Completo de Qualificação Térmica",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Planejamento e Execução",
                    description:
                      "Planejamento do estudo, estratégia de amostragem, distribuição técnica dos sensores e execução do monitoramento.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Tratamento Estatístico e Diagnóstico",
                    description:
                      "Tratamento estatístico, interpretação dos resultados e Diagnóstico 360° das causas de desvios térmicos.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Relatório e Suporte",
                    description:
                      "Relatório técnico completo com recomendações de engenharia e suporte pós-laudo para auditorias.",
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
                name: "Quanto tempo dura uma Qualificação Térmica?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "O tempo de monitoramento depende do tipo de ambiente, das exigências regulatórias e do protocolo definido no planejamento do estudo. A AMG define o período mais adequado durante o diagnóstico inicial.",
                },
              },
              {
                "@type": "Question",
                name: "O monitoramento precisa ser sempre de 72 horas?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Não necessariamente. O período de 72 horas é uma referência comum, mas a duração real depende das normas aplicáveis, da criticidade do produto armazenado e das características da instalação.",
                },
              },
              {
                "@type": "Question",
                name: "Qual a validade da Qualificação Térmica?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A validade varia conforme as exigências regulatórias e as políticas internas de qualidade da empresa. A AMG orienta sobre a periodicidade recomendada para cada tipo de ambiente e operação.",
                },
              },
              {
                "@type": "Question",
                name: "Quando preciso repetir o estudo?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A repetição costuma ser necessária após mudanças estruturais, alterações de layout, troca de equipamentos de climatização ou vencimento do prazo de validade definido em política interna ou normativa aplicável.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês atendem auditorias da ANVISA?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. Os estudos da AMG são desenvolvidos considerando os critérios técnicos da RDC 430 e RDC 653, com documentação estruturada para dar suporte a auditorias da ANVISA.",
                },
              },
              {
                "@type": "Question",
                name: "O relatório atende auditorias ISO?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. O relatório técnico da AMG é estruturado com rastreabilidade, tratamento estatístico e parecer conclusivo, atendendo aos requisitos documentais exigidos em auditorias de certificação ISO.",
                },
              },
              {
                "@type": "Question",
                name: "Os sensores possuem calibração RBC/Inmetro?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. Todos os sensores utilizados pela AMG possuem certificados de calibração rastreáveis à Rede Brasileira de Calibração (RBC/Inmetro), garantindo validade técnica aos resultados.",
                },
              },
              {
                "@type": "Question",
                name: "Qual a diferença entre Mapeamento e Qualificação Térmica?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "O mapeamento térmico identifica a distribuição de temperatura no ambiente, enquanto a qualificação térmica é o processo completo que inclui planejamento, execução, tratamento estatístico e parecer técnico conclusivo sobre a adequação do ambiente.",
                },
              },
              {
                "@type": "Question",
                name: "O que acontece se forem encontrados desvios?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A AMG identifica a causa técnica do desvio por meio do Diagnóstico 360° e apresenta recomendações de engenharia para corrigir o problema antes de uma nova qualificação.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês ajudam na correção das não conformidades?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. Além de identificar os desvios, a AMG orienta tecnicamente as adequações necessárias, podendo acompanhar o processo até a nova qualificação.",
                },
              },
              {
                "@type": "Question",
                name: "É possível realizar o estudo sem interromper a operação?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. O monitoramento é planejado para ocorrer durante a operação normal do ambiente, capturando as condições reais de uso sem necessidade de paralisação.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês atendem prazos urgentes?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. A AMG possui protocolos para mobilização acelerada em casos de auditorias iminentes ou notificações, priorizando o diagnóstico e a execução do estudo.",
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
              "https://www.amgengenharia.eng.br/qualificacao-termica#webpage",
            url: "https://www.amgengenharia.eng.br/qualificacao-termica",
            name: "Qualificação Térmica de Ambientes Climatizados, Refrigerados e Congelados | AMG",
            isPartOf: {
              "@id": "https://www.amgengenharia.eng.br/#website",
            },
            about: {
              "@id": "https://www.amgengenharia.eng.br/#organization",
            },
            description:
              "Engenharia especializada em Qualificação Térmica: planejamento, monitoramento, tratamento estatístico e suporte técnico para auditorias.",
            breadcrumb: {
              "@id":
                "https://www.amgengenharia.eng.br/qualificacao-termica#breadcrumb",
            },
            inLanguage: "pt-BR",
            potentialAction: [
              {
                "@type": "ReadAction",
                target: [
                  "https://www.amgengenharia.eng.br/qualificacao-termica",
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
                item: "https://www.amgengenharia.eng.br",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Qualificação Térmica",
                item: "https://www.amgengenharia.eng.br/qualificacao-termica",
              },
            ],
          }),
        }}
      />

      {children}
    </>
  );
}
