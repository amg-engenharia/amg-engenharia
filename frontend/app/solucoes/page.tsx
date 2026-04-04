"use client";

import { useState } from "react";
import {
  Calculator,
  ClipboardList,
  Ruler,
  HardHat,
  TrendingDown,
  Workflow,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  Clock,
  Shield,
  Award,
  Users,
  Zap,
  FileCheck,
  Wrench,
  Target,
  TrendingUp,
} from "lucide-react";
import Menu from "../components/Menu";
import Footer from "../components/Footer";

const solutions = [
  {
    icon: Calculator,
    title: "Análise de Viabilidade",
    description:
      "Estudos técnicos e econômicos detalhados para avaliar a viabilidade de projetos industriais antes do investimento. Analisamos custos, logística, mão de obra e retorno financeiro.",
    benefits: [
      "Relatórios executivos completos",
      "Projeção de ROI",
      "Análise de cenários",
      "Plano de ação estruturado",
    ],
  },
  {
    icon: Ruler,
    title: "Projetos de Engenharia",
    description:
      "Desenvolvimento completo de projetos industriais com foco em otimização de espaço, fluxo produtivo e conformidade com normas técnicas.",
    benefits: [
      "Layout produtivo otimizado",
      "Conformidade NR's e normas",
      "Dimensionamento técnico",
      "Integração de processos",
    ],
  },
  {
    icon: ClipboardList,
    title: "Consultoria em Eficiência",
    description:
      "Assessoria técnica especializada para otimização de processos produtivos, eliminação de desperdícios e redução de custos operacionais.",
    benefits: [
      "Diagnóstico operacional",
      "Mapeamento de processos",
      "Identificação de gargalos",
      "Plano de melhorias",
    ],
  },
  {
    icon: HardHat,
    title: "Gestão de Obras Industriais",
    description:
      "Coordenação completa de obras industriais, garantindo prazos, qualidade, segurança e dentro do orçamento estabelecido.",
    benefits: [
      "Planejamento de obras",
      "Gestão de cronograma",
      "Controle de qualidade",
      "Segurança do trabalho",
    ],
  },
  {
    icon: Workflow,
    title: "Lean Manufacturing",
    description:
      "Implementação de metodologias lean para eliminação de desperdícios, padronização de processos e aumento da produtividade.",
    benefits: [
      "Eliminação de desperdícios",
      "Fluxo contínuo de valor",
      "Padronização operacional",
      "Cultura de melhoria contínua",
    ],
  },
  {
    icon: TrendingDown,
    title: "Redução de Custos",
    description:
      "Análise dimensional detalhada e redirecionamento estratégico de recursos para redução sustentável de custos.",
    benefits: [
      "Análise de custos detalhada",
      "Redirecionamento de recursos",
      "Otimização de mão de obra",
      "Redução sustentável",
    ],
  },
];

const implementationSteps = [
  {
    icon: Target,
    step: "01",
    title: "Diagnóstico Inicial",
    description:
      "Realizamos uma análise completa da sua operação atual, identificando gargalos, desperdícios e oportunidades de melhoria. Inclui visita técnica, entrevistas com equipe e coleta de dados operacionais.",
  },
  {
    icon: FileCheck,
    step: "02",
    title: "Estudo e Planejamento",
    description:
      "Desenvolvemos o planejamento estratégico com cronograma detalhado, definição de metas, orçamento necessário e alocação de recursos. Apresentamos proposta técnica e comercial.",
  },
  {
    icon: Wrench,
    step: "03",
    title: "Implementação",
    description:
      "Execução das melhorias com acompanhamento técnico especializado. Inclui treinamento de equipes, ajustes de processos e gestão de mudanças operacionais.",
  },
  {
    icon: TrendingUp,
    step: "04",
    title: "Monitoramento",
    description:
      "Acompanhamento contínuo dos resultados através de indicadores claros. Realizamos ajustes finos e garantimos que os ganhos projetados sejam alcançados e sustentados.",
  },
];

const results = [
  {
    icon: TrendingDown,
    value: "22,3%",
    label: "Economia",
    description: "Redução média em custos de construção",
  },
  {
    icon: Zap,
    value: "6,9%",
    label: "Eficiência",
    description: "Ganho em eficiência operacional",
  },
  {
    icon: Award,
    value: "4,0%",
    label: "Crescimento",
    description: "Crescimento médio de mercado",
  },
  {
    icon: Users,
    value: "100%",
    label: "Clientes",
    description: "Satisfação em projetos entregues",
  },
];

const faqs = [
  {
    question: "Quais são as principais áreas de atuação da AMG?",
    answer:
      "Atuamos em engenharia industrial, consultoria em eficiência operacional, gestão de projetos, análise de viabilidade, gestão de obras e implementação de metodologias lean. Nosso foco é otimizar processos produtivos e reduzir custos operacionais.",
  },
  {
    question: "Como funciona o processo de análise de viabilidade?",
    answer:
      "Realizamos um estudo técnico-econômico completo que inclui análise do cenário atual, projeção de investimentos, cálculo de retorno (ROI), análise de riscos e elaboração de relatório executivo. Isso permite tomada de decisão fundamentada em dados.",
  },
  {
    question: "Qual o diferencial da AMG em projetos industriais?",
    answer:
      "Combinamos conhecimento técnico sólido com experiência prática no chão de fábrica. Nossos projetos são desenvolvidos considerando a realidade operacional do cliente, garantindo soluções viáveis e resultados mensuráveis.",
  },
  {
    question: "Vocês atendem empresas de qualquer porte?",
    answer:
      "Sim, atendemos desde pequenas indústrias até grandes corporações. Adaptamos nossas soluções à realidade e necessidades específicas de cada cliente, independentemente do porte.",
  },
  {
    question: "Qual é o prazo médio para entrega de um projeto?",
    answer:
      "O prazo varia conforme a complexidade e escopo do projeto. Uma análise de viabilidade pode levar 2-4 semanas, enquanto projetos de maior porte podem levar meses. Sempre estabelecemos cronogramas claros no início.",
  },
  {
    question: "Como é feito o acompanhamento dos resultados?",
    answer:
      "Trabalhamos com indicadores claros e metas definidas. Após a implementação, realizamos acompanhamento periódico para medir resultados, ajustar processos e garantir que os ganhos projetados sejam alcançados.",
  },
];

export default function SolucoesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-white)]">
      <Menu />

      {/* Hero Section */}
      <section className="relative bg-[var(--slate-900)] text-[var(--text-white)] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 40% 60%, rgba(240, 196, 45, 0.2) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
              style={{
                backgroundColor: "var(--brand-primary-light)",
                border: "1px solid var(--brand-primary-border)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--brand-primary)" }}
              />
              <span
                className="text-sm font-medium"
                style={{ color: "var(--brand-primary)" }}
              >
                Soluções em Engenharia
              </span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Soluções
              <span style={{ color: "var(--brand-primary)" }}>
                {" "}
                Inteligentes
              </span>
            </h1>
            <p className="text-lg lg:text-xl text-[var(--slate-400)] max-w-2xl mx-auto">
              Soluções práticas em engenharia industrial para otimizar sua
              operação, reduzir custos e aumentar a eficiência produtiva.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-[var(--bg-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span
              className="font-semibold text-sm uppercase tracking-wider"
              style={{ color: "var(--brand-primary)" }}
            >
              Nossas Soluções
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2">
              Engenharia para Resultados
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="group bg-[var(--bg-white)] rounded-2xl p-8 shadow-sm border border-[var(--border-muted)] hover:shadow-xl hover:border-[var(--brand-primary)] transition-all"
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: "var(--brand-primary-light)" }}
                >
                  <solution.icon
                    style={{ color: "var(--brand-primary)" }}
                    size={32}
                  />
                </div>
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                  {solution.title}
                </h3>
                <p className="text-[var(--text-secondary)] mb-6">
                  {solution.description}
                </p>
                <ul className="space-y-2">
                  {solution.benefits.map((benefit, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        size={16}
                        style={{ color: "var(--brand-primary)" }}
                      />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-[var(--slate-900)] text-[var(--text-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span
              className="font-semibold text-sm uppercase tracking-wider"
              style={{ color: "var(--brand-primary)" }}
            >
              Resultados Comprovados
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-2">
              Impacto na Indústria
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((result, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl"
                style={{ backgroundColor: "rgba(30, 41, 59, 0.5)" }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: "var(--brand-primary-light)" }}
                >
                  <result.icon
                    style={{ color: "var(--brand-primary)" }}
                    size={28}
                  />
                </div>
                <div
                  className="text-4xl font-bold mb-2"
                  style={{ color: "var(--brand-primary)" }}
                >
                  {result.value}
                </div>
                <h3 className="font-semibold mb-1">{result.label}</h3>
                <p className="text-[var(--slate-400)] text-sm">
                  {result.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Process - MELHORADO */}
      <section className="py-20 bg-[var(--slate-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span
              className="font-semibold text-sm uppercase tracking-wider"
              style={{ color: "var(--brand-primary)" }}
            >
              Nossa Metodologia
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2">
              Como Implementamos
            </h2>
            <p className="text-[var(--text-secondary)] mt-4 max-w-2xl mx-auto">
              Processo estruturado em 4 etapas para garantir resultados
              consistentes e mensuráveis em cada projeto.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {implementationSteps.map((item, index) => (
              <div
                key={index}
                className="relative bg-[var(--bg-white)] rounded-2xl p-8 shadow-sm border border-[var(--border-muted)] hover:shadow-lg transition-all"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: "var(--brand-primary-light)" }}
                >
                  <item.icon
                    size={24}
                    style={{ color: "var(--brand-primary)" }}
                  />
                </div>
                <div
                  className="text-4xl font-bold mb-3"
                  style={{ color: "var(--brand-primary-light)" }}
                >
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                  {item.title}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section - ACCORDEON */}
      <section className="py-20 bg-[var(--bg-white)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span
              className="font-semibold text-sm uppercase tracking-wider"
              style={{ color: "var(--brand-primary)" }}
            >
              Dúvidas Frequentes
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2">
              Perguntas e Respostas
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-[var(--border-muted)] rounded-xl overflow-hidden bg-[var(--bg-white)]"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-[var(--slate-50)] transition-colors"
                >
                  <span className="font-semibold text-[var(--text-primary)] pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[var(--brand-primary)] transition-transform duration-300 ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-6 pb-6">
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--slate-50)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mb-4">
            Vamos Otimizar sua Operação?
          </h2>
          <p className="text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
            Entre em contato para uma análise inicial gratuita. Nossa equipe
            está pronta para identificar oportunidades de melhoria na sua
            indústria.
          </p>
          <a
            href="https://api.whatsapp.com/send?phone=554799700333&text=Gostaria%20de%20conhecer%20mais%20sobre%20as%20soluções%20de%20engenharia%20da%20AMG"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-lg transition-all hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--brand-primary)",
              color: "var(--text-primary)",
            }}
          >
            Falar com Engenheiro
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
