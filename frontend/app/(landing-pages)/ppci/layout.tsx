import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projeto e Regularização de PPCI / Sistema Preventivo Contra Incêndio",
  description:
    "Engenharia especializada em Sistema Preventivo Contra Incêndio (SPCI/PPCI): projeto, execução, adequações, laudos, parte elétrica e regularização junto ao Corpo de Bombeiros Militar. Do diagnóstico técnico à aprovação final. Atendimento B2B.",
  keywords: [
    "sistema preventivo contra incêndio",
    "SPCI",
    "PPCI",
    "projeto preventivo contra incêndio",
    "projeto de incêndio",
    "regularização junto ao corpo de bombeiros",
    "adequação PPCI",
    "execução de sistema preventivo contra incêndio",
    "laudo de sistema preventivo",
    "teste de hidrantes",
    "rede de hidrantes",
    "sistema de alarme de incêndio",
    "iluminação de emergência",
    "instalações elétricas",
    "elétrica industrial",
    "projeto elétrico",
    "subestação",
    "sinalização de emergência",
    "engenharia contra incêndio",
    "engenharia de segurança contra incêndio",
    "corpo de bombeiros militar",
    "regularização de edificações",
    "segurança contra incêndio",
    "AVCB",
    "CBMSC",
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
    canonical: "https://www.amgengenharia.eng.br/ppci",
  },
  openGraph: {
    title:
      "Projeto e Regularização de PPCI / Sistema Preventivo Contra Incêndio | AMG",
    description:
      "A AMG conduz todo o processo do Sistema Preventivo Contra Incêndio: diagnóstico, projeto, execução, adequações, testes, laudos e aprovação junto ao Corpo de Bombeiros Militar.",
    url: "https://www.amgengenharia.eng.br/ppci",
    siteName: "AMG Soluções em Engenharia",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://www.amgengenharia.eng.br/og-image-ppci.jpg",
        width: 1200,
        height: 630,
        alt: "AMG Soluções em Engenharia - Sistema Preventivo Contra Incêndio (PPCI)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Projeto e Regularização de PPCI / Sistema Preventivo Contra Incêndio | AMG",
    description:
      "Engenharia especializada em PPCI: do diagnóstico técnico à aprovação junto ao Corpo de Bombeiros Militar.",
    images: ["https://www.amgengenharia.eng.br/og-image-ppci.jpg"],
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

export default function PpciLayout({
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
            "@id": "https://www.amgengenharia.eng.br/ppci",
            name: "AMG Soluções em Engenharia - Sistema Preventivo Contra Incêndio",
            description:
              "Engenharia especializada em projeto, execução, adequação e regularização de Sistema Preventivo Contra Incêndio (SPCI/PPCI) junto ao Corpo de Bombeiros Militar.",
            url: "https://www.amgengenharia.eng.br/ppci",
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
              "Projeto Preventivo Contra Incêndio",
              "Execução de Sistema Preventivo Contra Incêndio",
              "Regularização de PPCI junto ao Corpo de Bombeiros",
              "Laudos e Testes de Sistemas Preventivos",
              "Engenharia de Segurança Contra Incêndio",
            ],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Soluções em PPCI",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Essencial",
                    description:
                      "Projeto preventivo, extintores, iluminação de emergência, sinalização e aprovação junto ao Corpo de Bombeiros para pequenas empresas e edificações de baixa complexidade.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Corporativo",
                    description:
                      "Rede de hidrantes, alarmes, detectores, compartimentação e execução completa para indústrias e centros logísticos.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Plano Engenharia Especializada",
                    description:
                      "Estudos de engenharia, análise de riscos e sistemas personalizados para operações com GLP, caldeiras, inflamáveis e processos industriais especiais.",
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
            serviceType: "Sistema Preventivo Contra Incêndio (SPCI/PPCI)",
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
              name: "Processo Completo de Regularização PPCI",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Diagnóstico e Projeto",
                    description:
                      "Diagnóstico técnico, levantamento em campo, estudo normativo e desenvolvimento do projeto preventivo.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Execução e Testes",
                    description:
                      "Execução completa dos sistemas, testes hidráulicos e operacionais.",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Aprovação e Suporte",
                    description:
                      "Acompanhamento da vistoria, aprovação junto ao Corpo de Bombeiros Militar e suporte pós-aprovação.",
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
                name: "Meu AVCB venceu. O que fazer?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A AMG realiza um diagnóstico técnico da edificação para identificar o que ainda atende às normas vigentes e o que precisa de adequação, conduzindo todo o processo até a renovação do AVCB junto ao Corpo de Bombeiros Militar.",
                },
              },
              {
                "@type": "Question",
                name: "Quanto tempo demora?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "O prazo depende da complexidade da edificação e dos sistemas exigidos. Após a visita técnica inicial, a AMG apresenta um cronograma detalhado com prazos realistas para projeto, execução e aprovação.",
                },
              },
              {
                "@type": "Question",
                name: "Minha empresa pode continuar funcionando?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Na maioria dos casos, sim. O diagnóstico, o projeto e grande parte da execução são planejados para não interromper a operação, com cronogramas que respeitam os turnos de produção da empresa.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês fazem somente projetos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Não. A AMG desenvolve o projeto preventivo e também conduz a execução completa, as adequações, os testes, os laudos e o acompanhamento até a aprovação final.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês executam também?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. A AMG executa os sistemas preventivos especificados em projeto, garantindo compatibilidade entre engenharia e execução, sob uma única responsabilidade técnica.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês acompanham a vistoria?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. A AMG acompanha tecnicamente a vistoria do Corpo de Bombeiros Militar, representando o cliente e respondendo às exigências técnicas em tempo real.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês resolvem notificações?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sim. A AMG analisa a notificação recebida, elabora o plano técnico de regularização e conduz o processo até a resolução junto ao órgão fiscalizador.",
                },
              },
              {
                "@type": "Question",
                name: "Meu prédio é antigo. Preciso trocar tudo?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Não necessariamente. O diagnóstico técnico identifica o que já atende às normas e o que realmente precisa de adequação, evitando investimentos desnecessários.",
                },
              },
              {
                "@type": "Question",
                name: "Vocês fazem apenas laudos?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Não. Os laudos são parte de um processo mais amplo, que pode incluir projeto, execução, adequações e regularização, conforme a necessidade identificada no diagnóstico.",
                },
              },
              {
                "@type": "Question",
                name: "Quanto custa um PPCI?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "O investimento varia conforme a área, o uso da edificação, a carga de incêndio e os sistemas exigidos. A AMG apresenta uma proposta técnica detalhada após o diagnóstico inicial.",
                },
              },
              {
                "@type": "Question",
                name: "Como saber quais sistemas são obrigatórios?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Os sistemas obrigatórios dependem da classificação, da área construída, da altura e do uso da edificação, conforme os critérios do Corpo de Bombeiros Militar. A AMG realiza esse enquadramento técnico no diagnóstico.",
                },
              },
              {
                "@type": "Question",
                name: "Quanto tempo leva uma regularização?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Cada regularização tem um prazo próprio, definido conforme a complexidade da edificação e o volume de adequações necessárias. A AMG apresenta esse prazo já na proposta técnica, após o diagnóstico.",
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
            "@id": "https://www.amgengenharia.eng.br/ppci#webpage",
            url: "https://www.amgengenharia.eng.br/ppci",
            name: "Projeto e Regularização de PPCI / Sistema Preventivo Contra Incêndio | AMG",
            isPartOf: {
              "@id": "https://www.amgengenharia.eng.br/#website",
            },
            about: {
              "@id": "https://www.amgengenharia.eng.br/#organization",
            },
            description:
              "Engenharia especializada em Sistema Preventivo Contra Incêndio: projeto, execução, adequações, laudos e regularização junto ao Corpo de Bombeiros Militar.",
            breadcrumb: {
              "@id": "https://www.amgengenharia.eng.br/ppci#breadcrumb",
            },
            inLanguage: "pt-BR",
            potentialAction: [
              {
                "@type": "ReadAction",
                target: ["https://www.amgengenharia.eng.br/ppci"],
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
                name: "Sistema Preventivo Contra Incêndio (PPCI)",
                item: "https://www.amgengenharia.eng.br/ppci",
              },
            ],
          }),
        }}
      />

      {children}
    </>
  );
}
