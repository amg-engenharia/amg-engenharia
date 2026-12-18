"use client";

import { motion } from "framer-motion";
import {
  Factory,
  Settings,
  ClipboardCheck,
  HardHat,
  Workflow,
  BarChart3,
  PenTool,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Menu from "../components/Menu";
import Footer from "../components/Footer";
import Image from "next/image";

const specialties = [
  {
    icon: Factory,
    title: "Engenharia Industrial",
    description:
      "Projetos completos para instalações industriais, desde o planejamento até a execução, otimizando processos produtivos.",
    features: [
      "Layout industrial otimizado",
      "Análise de fluxo produtivo",
      "Dimensionamento de equipamentos",
      "Gestão de projetos industriais",
    ],
  },
  {
    icon: Settings,
    title: "Consultoria em Eficiência",
    description:
      "Análise e implementação de melhorias para redução de custos e aumento da produtividade operacional.",
    features: [
      "Análise dimensional detalhada",
      "Redirecionamento de recursos",
      "Otimização de processos",
      "Redução operacional sustentável",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Gestão de Projetos",
    description:
      "Coordenação completa de projetos de engenharia, garantindo prazos, custos e qualidade.",
    features: [
      "Planejamento estratégico",
      "Controle de cronogramas",
      "Gestão de riscos",
      "Acompanhamento de entregas",
    ],
  },
  {
    icon: HardHat,
    title: "Segurança do Trabalho",
    description:
      "Soluções em segurança ocupacional, NR's e programas de gestão de riscos para sua empresa.",
    features: [
      "Adequação às NR's",
      "Laudos técnicos",
      "PCMSO e PGR",
      "Treinamentos específicos",
    ],
  },
  {
    icon: Workflow,
    title: "Lean Construction",
    description:
      "Aplicação de metodologias lean na construção civil para eliminar desperdícios e agregar valor.",
    features: [
      "Eliminação de desperdícios",
      "Fluxo contínuo de valor",
      "Melhoria contínua",
      "Padronização de processos",
    ],
  },
  {
    icon: BarChart3,
    title: "Análise de Viabilidade",
    description:
      "Estudos técnicos e econômicos para auxiliar na tomada de decisão de investimentos.",
    features: [
      "Estudos de viabilidade técnica",
      "Análise econômica-financeira",
      "Previsão de retorno",
      "Relatórios executivos",
    ],
  },
];

const differentials = [
  {
    icon: PenTool,
    title: "Projetos Customizados",
    description: "Soluções sob medida para cada necessidade específica",
  },
  {
    icon: ShieldCheck,
    title: "Qualidade Garantida",
    description: "Processos certificados e equipe especializada",
  },
  {
    icon: Zap,
    title: "Agilidade",
    description: "Entregas rápidas sem comprometer a qualidade",
  },
];

export default function EspecialidadesPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-white)]">
      {/* Menu Component */}
      <Menu />

      {/* Hero Section */}
      <section className="relative text-(--text-white) overflow-hidden min-h-[400px] lg:min-h-[500px] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/solucoes-banner.jpg"
            alt="Especialidades AMG"
            fill
            className="object-cover"
            priority
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-[var(--slate-900)]/70" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative z-10 w-full">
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
                Nossas Especialidades
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl lg:text-6xl font-bold leading-tight mb-6 drop-shadow-lg"
            >
              Soluções em
              <span style={{ color: "var(--brand-primary)" }}> Engenharia</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg lg:text-xl text-[var(--slate-200)] max-w-2xl mx-auto drop-shadow-md"
            >
              Oferecemos um portfólio completo de serviços especializados para
              atender às demandas do setor industrial com excelência.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Specialties Grid */}
      <section className="py-20 bg-[var(--bg-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialties.map((specialty, index) => (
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
                  <specialty.icon
                    style={{ color: "var(--brand-primary)" }}
                    size={32}
                  />
                </div>
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                  {specialty.title}
                </h3>
                <p className="text-[var(--text-secondary)] mb-6">
                  {specialty.description}
                </p>
                <ul className="space-y-2">
                  {specialty.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        size={16}
                        style={{ color: "var(--brand-primary)" }}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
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
              Como Trabalhamos
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Diagnóstico",
                description:
                  "Análise aprofundada da situação atual e mapeamento de necessidades.",
              },
              {
                step: "02",
                title: "Planejamento",
                description:
                  "Desenvolvimento de estratégias e definição de cronograma.",
              },
              {
                step: "03",
                title: "Execução",
                description:
                  "Implementação das soluções com acompanhamento contínuo.",
              },
              {
                step: "04",
                title: "Resultados",
                description: "Medição de resultados e otimização contínua.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative"
              >
                <div
                  className="text-5xl font-bold mb-4"
                  style={{ color: "var(--brand-primary-light)" }}
                >
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
                  {item.title}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm">
                  {item.description}
                </p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 right-0 transform translate-x-1/2">
                    <ArrowRight className="text-[var(--slate-300)]" size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-20 bg-[var(--bg-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="font-semibold text-sm uppercase tracking-wider"
                style={{ color: "var(--brand-primary)" }}
              >
                Por que Escolher a AMG
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2 mb-6">
                Compromisso com Resultados
              </h2>
              <p className="text-[var(--text-secondary)] mb-8">
                Nossa equipe multidisciplinar combina conhecimento técnico com
                experiência prática, garantindo soluções efetivas que geram
                resultados mensuráveis para sua empresa.
              </p>

              <div className="space-y-6">
                {differentials.map((diff, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    className="flex items-start gap-4"
                  >
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "var(--brand-primary-light)" }}
                    >
                      <diff.icon
                        style={{ color: "var(--brand-primary)" }}
                        size={24}
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)] mb-1">
                        {diff.title}
                      </h3>
                      <p className="text-[var(--text-secondary)] text-sm">
                        {diff.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-2xl p-8 lg:p-12"
              style={{ backgroundColor: "var(--slate-900)" }}
            >
              <h3
                className="text-2xl font-bold mb-6"
                style={{ color: "var(--brand-primary)" }}
              >
                Solicite uma Proposta
              </h3>
              <p className="text-slate-400 mb-8">
                Entre em contato conosco para discutir seu projeto. Nossa equipe
                está pronta para desenvolver a solução ideal para sua empresa.
              </p>

              <div className="space-y-4">
                <a
                  href="https://api.whatsapp.com/send?phone=554799700333&text=Gostaria%20de%20solicitar%20uma%20proposta%20para%20meu%20projeto%20(ref.%20SITE)"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-slate-800 hover:text-slate-800 font-bold hover:bg-brand-primary text-(--text-white) p-4 rounded-lg transition-all group"
                >
                  <span className="font-medium">Solicitar Proposta</span>
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </a>
                <a
                  href="tel:+554799700333"
                  className="flex items-center justify-between bg-slate-800 hover:text-slate-800 font-bold hover:bg-brand-primary text-(--text-white) p-4 rounded-lg transition-all"
                >
                  <span className="font-medium">
                    Ligar para (47) 9 9970-0333
                  </span>
                </a>
                <a
                  href="mailto:amg@amgengenharia.eng.br"
                  className="flex items-center justify-between bg-slate-800 hover:text-slate-800 font-bold hover:bg-brand-primary text-(--text-white) p-4 rounded-lg transition-all"
                >
                  <span className="font-medium">Enviar E-mail</span>
                </a>
              </div>
            </motion.div>
          </div>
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
              Vamos Começar seu Projeto?
            </h2>
            <p className="text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
              Nossa equipe está pronta para analisar suas necessidades e propor
              as melhores soluções em engenharia industrial.
            </p>
            <motion.a
              href="https://api.whatsapp.com/send?phone=554799700333&text=Gostaria%20de%20conhecer%20mais%20sobre%20as%20especialidades%20da%20AMG%20(ref.%20SITE)"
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
              Falar com Especialista
              <ArrowRight size={20} />
            </motion.a>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
