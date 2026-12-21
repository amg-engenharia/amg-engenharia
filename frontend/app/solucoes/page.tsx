"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingDown,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  Award,
  Users,
  Zap,
  FileCheck,
  Wrench,
  Target,
  TrendingUp,
  Sun,
  Leaf,
  Landmark,
  Globe,
  Sparkles,
  Building2,
  HelpCircle,
  MessageCircle,
} from "lucide-react";
import Menu from "../components/Menu";
import Footer from "../components/Footer";

const solutions = [
  {
    icon: Building2,
    title: "Metodologia BIM",
    description:
      "Projetos desenvolvidos com Building Information Modeling para máxima precisão, colaboração integrada e gestão eficiente do ciclo de vida da construção.",
    benefits: [
      "Modelagem 3D inteligente",
      "Detecção de conflitos automatizada",
      "Quantificação precisa de materiais",
      "Integração multidisciplinar",
    ],
  },
  {
    icon: Sun,
    title: "Eficiência Energética & Solar",
    description:
      "Soluções completas para redução do consumo energético e implementação de sistemas fotovoltaicos, combinando economia com sustentabilidade.",
    benefits: [
      "Auditoria energética completa",
      "Dimensionamento de sistemas solares",
      "Payback e análise de retorno",
      "Integração com sistema existente",
    ],
  },
  {
    icon: Landmark,
    title: "Incentivos Fiscais",
    description:
      "Identificação e acompanhamento de linhas de financiamento, subsídios e benefícios fiscais disponíveis para projetos industriais e sustentáveis.",
    benefits: [
      "Mapeamento de oportunidades",
      "Elaboração de documentação",
      "Acompanhamento de editais",
      "Maximização de recursos",
    ],
  },
  {
    icon: Globe,
    title: "Padrões Nacionais e Internacionais",
    description:
      "Garantia de conformidade total com normas técnicas brasileiras (NRs, ABNT) e padrões internacionais (ISO, IEC) para exportação e compliance.",
    benefits: [
      "Adequação às NRs e ABNT NBR",
      "Certificações ISO 9001/14001",
      "Normas internacionais IEC/ANSI",
      "Laudos técnicos validados",
    ],
  },
  {
    icon: Sparkles,
    title: "Projetos Especiais",
    description:
      "Engenharia customizada para demandas únicas: ambientes controlados, clean rooms, laboratórios, plantas de processo e instalações de alta complexidade.",
    benefits: [
      "Engenharia sob medida",
      "Ambientes controlados",
      "Integração de sistemas críticos",
      "Validação e qualificação",
    ],
  },
  {
    icon: Leaf,
    title: "Sustentabilidade Industrial",
    description:
      "Estratégias de descarbonização, economia circular, gestão de resíduos e certificações ambientais para indústrias comprometidas com o ESG.",
    benefits: [
      "Diagnóstico ambiental",
      "Plano de descarbonização",
      "Gestão de resíduos",
      "Certificações ESG",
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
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
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl lg:text-6xl font-bold leading-tight mb-6"
            >
              Soluções
              <span style={{ color: "var(--brand-primary)" }}>
                {" "}
                Inteligentes
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg lg:text-xl text-[var(--slate-400)] max-w-2xl mx-auto"
            >
              Soluções práticas em engenharia industrial para otimizar sua
              operação, reduzir custos e aumentar a eficiência produtiva.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-[var(--bg-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span
              className="font-semibold text-sm uppercase tracking-wider"
              style={{ color: "var(--brand-primary)" }}
            >
              Nossas Soluções
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2">
              Engenharia para Resultados
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="group bg-[var(--bg-white)] rounded-2xl p-8 shadow-sm border border-[var(--border-muted)] hover:shadow-md hover:border-[var(--brand-primary)] transition-all"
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-[var(--slate-900)] text-[var(--text-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span
              className="font-semibold text-sm uppercase tracking-wider"
              style={{ color: "var(--brand-primary)" }}
            >
              Resultados Comprovados
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-2">
              Impacto na Indústria
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {results.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Process - MELHORADO */}
      <section className="py-20 bg-[var(--slate-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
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
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {implementationSteps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="relative bg-[var(--bg-white)] rounded-2xl p-8 shadow-sm border border-[var(--border-muted)] hover:shadow-md transition-all"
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section - Accordion Profissional */}
      <section className="py-24 bg-[var(--slate-900)] relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span
              className="inline-flex items-center gap-2 font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full"
              style={{
                color: "var(--brand-primary)",
                backgroundColor: "rgba(240, 196, 45, 0.1)",
                border: "1px solid rgba(240, 196, 45, 0.2)",
              }}
            >
              <HelpCircle size={16} />
              Dúvidas Frequentes
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-white mt-6 mb-4">
              Perguntas e Respostas
            </h2>
            <p className="text-[var(--slate-400)] text-lg max-w-2xl mx-auto">
              Esclarecemos as principais dúvidas sobre nossas soluções em
              engenharia industrial
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03, duration: 0.3 }}
                className={`rounded-2xl overflow-hidden transition-all duration-300 border ${
                  openFaq === index
                    ? "bg-[#1e293b] border-[var(--brand-primary)]/30 shadow-xl shadow-black/20"
                    : "bg-[#1e293b] border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 lg:p-8 text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                        openFaq === index
                          ? "bg-[var(--brand-primary)] text-[var(--slate-900)]"
                          : "bg-white/10 text-[var(--brand-primary)] group-hover:bg-white/20"
                      }`}
                    >
                      <span className="font-bold text-sm">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span
                      className={`font-semibold text-lg pr-4 transition-colors duration-300 ${
                        openFaq === index
                          ? "text-white"
                          : "text-white/90 group-hover:text-white"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      openFaq === index
                        ? "bg-[var(--brand-primary)] text-[var(--slate-900)]"
                        : "bg-white/10 text-white group-hover:bg-white/20"
                    }`}
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-6 lg:px-8 pb-6 lg:pb-8 pt-2">
                        <div className="h-px bg-gradient-to-r from-[var(--brand-primary)]/50 via-white/20 to-transparent mb-4" />
                        <p className="text-gray-300 leading-relaxed text-base lg:text-lg">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* CTA Final */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="text-[var(--slate-400)] mb-6">
              Ainda tem dúvidas? Fale diretamente com nossos especialistas
            </p>
            <motion.a
              href="https://api.whatsapp.com/send?phone=554799700333&text=Olá!%20Tenho%20dúvidas%20sobre%20as%20soluções%20da%20AMG%20(ref.%20SITE)"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-[var(--brand-primary)]/20"
              style={{
                backgroundColor: "var(--brand-primary)",
                color: "var(--slate-900)",
              }}
            >
              <MessageCircle size={22} />
              Falar com Especialista
              <ArrowRight size={18} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--slate-50)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mb-4">
              Vamos Otimizar sua Operação?
            </h2>
            <p className="text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
              Entre em contato para uma análise inicial gratuita. Nossa equipe
              está pronta para identificar oportunidades de melhoria na sua
              indústria.
            </p>
            <motion.a
              href="https://api.whatsapp.com/send?phone=554799700333&text=Gostaria%20de%20conhecer%20mais%20sobre%20as%20soluções%20de%20engenharia%20da%20AMG%20(ref.%20SITE)"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-lg transition-all"
              style={{
                backgroundColor: "var(--brand-primary)",
                color: "var(--text-primary)",
              }}
            >
              Falar com Engenheiro
              <ArrowRight size={20} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
