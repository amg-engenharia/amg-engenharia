"use client";

import Image from "next/image";
import { SectionBg, ImageBand, PhotoMosaic } from "@/app/components/lp/Visuals";
import { LeadFormSection } from "@/app/components/lp/LeadForm";
import { ClientLogos } from "@/app/components/lp/ClientLogos";
import { TrustBar, QuickDiagnosis, Commitments, FloatingWhatsApp, CtaReassurance, whatsappHref } from "@/app/components/lp/Conversion";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  ChevronDown,
  CheckCircle2,
  MessageCircle,
  HelpCircle,
  Building2,
  Truck,
  Hospital,
  Layers,
  ClipboardCheck,
  FileCheck,
  Workflow,
  ShieldCheck,
  Milestone,
  Users,
  Award,
  ArrowRight,
  Phone,
  X,
  Search,
  Gauge,
  Thermometer,
  Snowflake,
  FlaskConical,
  Dna,
  PawPrint,
  UtensilsCrossed,
  SprayCan,
  Warehouse,
  Wind,
  DoorOpen,
  Boxes,
  BarChart3,
  LineChart,
  AlertTriangle,
  ShieldAlert,
  FileWarning,
  FileX,
  PackageX,
  CalendarClock,
  ClipboardList,
  Compass,
  MapPin,
} from "lucide-react";
import Footer from "../../components/Footer";

const WHATSAPP_NUMBER = "554799700333";

function waLink(text: string) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    `${text} (ref. TERMICA)`
  )}`;
}

// Sticky CTA bar
function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          exit={{ y: -100 }}
          className="fixed top-0 left-0 right-0 z-50 bg-[var(--slate-900)]/95 backdrop-blur-md border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
            <div className="hidden sm:flex items-center gap-2 text-white/80 text-sm">
              <Thermometer size={16} className="text-[var(--brand-primary)]" />
              <span>Qualificação Térmica de ambientes climatizados, refrigerados e congelados</span>
            </div>
            <motion.a
              href={waLink("Quero solicitar um Diagnóstico Técnico de Qualificação Térmica")}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 bg-[var(--brand-primary)] text-[var(--slate-900)] px-4 py-2 rounded-lg font-semibold text-sm shrink-0"
            >
              <Phone size={16} />
              <span className="hidden sm:inline">Solicitar Diagnóstico Técnico</span>
              <span className="sm:hidden">Falar com Engenheiro</span>
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SectionTag({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-medium text-sm mb-4">
      <Icon size={16} />
      {children}
    </span>
  );
}

// ---- Data ----

const empathyPoints = [
  { icon: FileWarning, label: "Auditorias ANVISA" },
  { icon: Users, label: "Auditorias de clientes" },
  { icon: Award, label: "Certificações ISO" },
  { icon: ClipboardCheck, label: "Exigências internas de qualidade" },
  { icon: PackageX, label: "Risco de perda de produtos" },
  { icon: ShieldAlert, label: "Risco sanitário" },
  { icon: ClipboardList, label: "Histórico incompleto" },
  { icon: CalendarClock, label: "Estudos antigos" },
  { icon: FileX, label: "Documentação insuficiente" },
  { icon: AlertTriangle, label: "Medo de um relatório sem embasamento técnico" },
];

const fullProcessBlocks = [
  { icon: Compass, label: "Planejamento do estudo" },
  { icon: Search, label: "Definição da estratégia de amostragem" },
  { icon: Thermometer, label: "Distribuição técnica dos sensores" },
  { icon: Gauge, label: "Execução do monitoramento" },
  { icon: BarChart3, label: "Tratamento estatístico" },
  { icon: LineChart, label: "Interpretação dos resultados" },
  { icon: ShieldCheck, label: "Recomendações de engenharia" },
  { icon: Users, label: "Suporte após a entrega" },
];

const analysisPoints = [
  "Fluxo de ar",
  "Distribuição térmica",
  "Isolamento",
  "Equipamentos",
  "Processos operacionais",
  "Abertura de portas",
  "Layout de armazenagem",
  "Capacidade instalada",
  "Condições ambientais",
  "Riscos de excursão",
];

const reportItems = [
  "Certificados de calibração RBC/Inmetro",
  "Plano de amostragem",
  "Justificativa técnica do posicionamento dos sensores",
  "Tratamento estatístico completo",
  "Gráficos",
  "Mapas térmicos",
  "MKT",
  "Desvio padrão",
  "Análise das excursões",
  "Pontos críticos",
  "Parecer técnico",
  "Recomendações de engenharia",
  "Conclusão técnica",
];

const methodologySteps = [
  "Diagnóstico Técnico",
  "Levantamento das Características da Operação",
  "Planejamento do Estudo",
  "Posicionamento Estratégico dos Sensores",
  "Execução do Monitoramento",
  "Tratamento Estatístico",
  "Análise de Engenharia",
  "Emissão do Relatório",
  "Reunião Técnica de Entrega",
  "Suporte Pós-Laudo",
];

const segments = [
  { icon: FlaskConical, label: "Indústrias Farmacêuticas" },
  { icon: Truck, label: "Distribuidoras" },
  { icon: Warehouse, label: "Operadores Logísticos" },
  { icon: Boxes, label: "Centros de Distribuição" },
  { icon: Hospital, label: "Hospitais" },
  { icon: FlaskConical, label: "Laboratórios" },
  { icon: Search, label: "Centros de Pesquisa" },
  { icon: Dna, label: "Biotecnologia" },
  { icon: PawPrint, label: "Veterinária" },
  { icon: UtensilsCrossed, label: "Indústria Alimentícia" },
  { icon: SprayCan, label: "Indústria Cosmética" },
  { icon: Snowflake, label: "Armazéns Climatizados" },
  { icon: Thermometer, label: "Empresas com Cadeia do Frio" },
];

const authorityBadges = [
  "Conhecimento das RDCs",
  "Conhecimento das Boas Práticas de Armazenagem",
  "Conhecimento dos processos industriais",
  "Engenharia aplicada",
  "Diagnóstico consultivo",
  "Estudos personalizados",
  "Suporte técnico",
  "Atendimento corporativo",
  "Foco exclusivo em empresas B2B",
];

const processSteps = [
  "Contato",
  "Diagnóstico Inicial",
  "Visita Técnica",
  "Proposta",
  "Planejamento",
  "Execução do Estudo",
  "Tratamento dos Dados",
  "Entrega Técnica",
  "Suporte",
];

const faqs = [
  {
    question: "Quanto tempo dura uma Qualificação Térmica?",
    answer: "O tempo de monitoramento depende do tipo de ambiente, das exigências regulatórias e do protocolo definido no planejamento do estudo. A AMG define o período mais adequado durante o diagnóstico inicial.",
  },
  {
    question: "O monitoramento precisa ser sempre de 72 horas?",
    answer: "Não necessariamente. O período de 72 horas é uma referência comum, mas a duração real depende das normas aplicáveis, da criticidade do produto armazenado e das características da instalação.",
  },
  {
    question: "Qual a validade da Qualificação Térmica?",
    answer: "A validade varia conforme as exigências regulatórias e as políticas internas de qualidade da empresa. A AMG orienta sobre a periodicidade recomendada para cada tipo de ambiente e operação.",
  },
  {
    question: "Quando preciso repetir o estudo?",
    answer: "A repetição costuma ser necessária após mudanças estruturais, alterações de layout, troca de equipamentos de climatização ou vencimento do prazo de validade definido em política interna ou normativa aplicável.",
  },
  {
    question: "Vocês atendem auditorias da ANVISA?",
    answer: "Sim. Os estudos da AMG são desenvolvidos considerando os critérios técnicos da RDC 430 e RDC 653, com documentação estruturada para dar suporte a auditorias da ANVISA.",
  },
  {
    question: "O relatório atende auditorias ISO?",
    answer: "Sim. O relatório técnico da AMG é estruturado com rastreabilidade, tratamento estatístico e parecer conclusivo, atendendo aos requisitos documentais exigidos em auditorias de certificação ISO.",
  },
  {
    question: "Os sensores possuem calibração RBC/Inmetro?",
    answer: "Sim. Todos os sensores utilizados pela AMG possuem certificados de calibração rastreáveis à Rede Brasileira de Calibração (RBC/Inmetro), garantindo validade técnica aos resultados.",
  },
  {
    question: "Qual a diferença entre Mapeamento e Qualificação Térmica?",
    answer: "O mapeamento térmico identifica a distribuição de temperatura no ambiente, enquanto a qualificação térmica é o processo completo que inclui planejamento, execução, tratamento estatístico e parecer técnico conclusivo sobre a adequação do ambiente.",
  },
  {
    question: "O que acontece se forem encontrados desvios?",
    answer: "A AMG identifica a causa técnica do desvio por meio do Diagnóstico 360° e apresenta recomendações de engenharia para corrigir o problema antes de uma nova qualificação.",
  },
  {
    question: "Vocês ajudam na correção das não conformidades?",
    answer: "Sim. Além de identificar os desvios, a AMG orienta tecnicamente as adequações necessárias, podendo acompanhar o processo até a nova qualificação.",
  },
  {
    question: "É possível realizar o estudo sem interromper a operação?",
    answer: "Sim. O monitoramento é planejado para ocorrer durante a operação normal do ambiente, capturando as condições reais de uso sem necessidade de paralisação.",
  },
  {
    question: "Vocês atendem prazos urgentes?",
    answer: "Sim. A AMG possui protocolos para mobilização acelerada em casos de auditorias iminentes ou notificações, priorizando o diagnóstico e a execução do estudo.",
  },
];

// ---- Page ----

export default function QualificacaoTermicaPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-white)]">
      <FloatingWhatsApp href={whatsappHref("Olá! Vim pela página de Qualificação Térmica e quero falar com um engenheiro", "TERMICA")} />
      <StickyCTA />

      {/* 1. Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--slate-900)]">
        <div className="absolute inset-0">
          <Image
            src="/images/lp/termica-hero.jpg"
            alt="Câmara fria com circulação de ar entre os paletes"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--slate-900)]/90 via-[var(--slate-900)]/70 to-[var(--slate-900)]/85" />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--brand-primary)]/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--brand-primary)]/10 rounded-full blur-3xl"
          />
        </div>

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 w-full"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-28 lg:py-36 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--brand-primary)]/10 border border-[var(--brand-primary)]/20 mb-8"
            >
              <Thermometer size={16} className="text-[var(--brand-primary)]" />
              <span className="text-[var(--brand-primary)] font-medium text-sm">
                Engenharia de Validação Térmica
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Sua próxima auditoria{" "}
              <span className="text-[var(--brand-primary)]">
                não deveria depender da sorte.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg sm:text-xl text-white/70 mb-4 max-w-3xl mx-auto"
            >
              A AMG realiza estudos completos de Qualificação Térmica para
              ambientes climatizados, refrigerados e congelados, entregando
              documentação técnica robusta, análise de engenharia e suporte
              consultivo para garantir conformidade perante auditorias,
              clientes e órgãos reguladores.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-sm text-white/50 mb-10 max-w-xl mx-auto"
            >
              Atendimento exclusivamente B2B — indústrias farmacêuticas,
              operadores logísticos e empresas com cadeia do frio.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-col items-center gap-4 mb-12"
            >
              <motion.a
                href={waLink("Quero solicitar um Diagnóstico Técnico de Qualificação Térmica")}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-[var(--brand-primary)] text-[var(--slate-900)] px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-[var(--brand-primary)]/25"
              >
                <ArrowRight size={20} />
                Solicitar Diagnóstico Técnico
              </motion.a>
              <CtaReassurance />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap justify-center gap-x-8 gap-y-3"
            >
              {[
                "Sensores Calibrados RBC/Inmetro",
                "Estudos Personalizados",
                "Diagnóstico 360°",
                "Relatórios Técnicos",
                "Suporte Consultivo",
              ].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 text-white/70 text-sm"
                >
                  <CheckCircle2 size={16} className="text-[var(--brand-primary)]" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      <TrustBar />

      <ClientLogos />

      {/* 2. Seção de Empatia Técnica */}
      <section className="overflow-hidden relative py-24 bg-slate-50">
        <SectionBg src="corredor-frio.jpg" tone="light" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={ShieldAlert}>Empatia Técnica</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              Nós sabemos o que está em jogo durante uma auditoria.
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-6 text-lg">
              Um Responsável Técnico, Farmacêutico, Gestor da Qualidade ou
              Gestor Industrial convive diariamente com este tipo de pressão.
              Um estudo superficial pode gerar dúvidas justamente quando o
              cliente mais precisa de segurança.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {empathyPoints.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-col items-start gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                  <item.icon size={18} className="text-red-500" />
                </div>
                <span className="text-slate-800 font-medium text-sm leading-snug">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnóstico rápido */}
      <QuickDiagnosis
        refCode="TERMICA"
        title="Qual qualificação térmica você precisa?"
        subtitle="Responda 2 perguntas e um engenheiro da AMG já recebe o seu contexto pelo WhatsApp."
        intro="Olá! Fiz o diagnóstico rápido na página de Qualificação Térmica."
        questions={[
            { label: "Ambiente", options: ["Câmara fria (2 a 8 °C)", "Congelados (abaixo de 0 °C)", "Armazém climatizado (15 a 25 °C)", "Veículo refrigerado"] },
            { label: "Motivo", options: ["Auditoria ANVISA ou cliente", "Estudo vencido ou antigo", "Novo ambiente ou reforma", "Certificação ISO ou BPA"] }
        ]}
      />

      {/* 3. Muito além da medição de temperatura */}
      <section className="overflow-hidden relative py-24 bg-slate-900">
        <SectionBg src="cd-estantes.jpg" tone="dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={ShieldCheck}>Solução Completa</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              A AMG resolve todo o processo de Qualificação Térmica.
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">
              Muitas empresas apenas instalam sensores e entregam um PDF. O
              objetivo da AMG não é apenas medir — é garantir que o ambiente
              esteja realmente preparado para auditorias e para preservar a
              qualidade dos produtos armazenados.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {fullProcessBlocks.map((step, index) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-4 hover:border-brand-primary/30 transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-primary/15 flex items-center justify-center shrink-0">
                  <step.icon size={18} className="text-brand-primary" />
                </div>
                <span className="text-white/90 text-sm font-medium">
                  {step.label}
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <motion.a
              href={waLink("Quero conhecer a solução completa de Qualificação Térmica da AMG")}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-brand-primary text-slate-900 px-8 py-4 rounded-xl font-bold text-lg"
            >
              <ArrowRight size={20} />
              Solicitar Diagnóstico Técnico
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* 4. Planos */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Layers}>Níveis de Complexidade</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Escolha a metodologia adequada para sua operação
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Plano Logística */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-50 rounded-3xl p-8 border-2 border-slate-200 hover:border-brand-primary/30 transition-all flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-500/15 flex items-center justify-center">
                  <Warehouse size={24} className="text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Plano Logística
                </h3>
              </div>
              <p className="text-sm text-slate-500 mb-2">Ideal para</p>
              <p className="text-slate-700 text-sm mb-6">
                Operadores logísticos, armazéns secos, centros de distribuição,
                estoques climatizados e empresas com Boas Práticas de
                Armazenagem
              </p>
              <p className="text-sm text-slate-500 mb-3">Pode contemplar</p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Qualificação térmica",
                  "Distribuição estratégica de sensores",
                  "Relatório técnico",
                  "Gráficos de estabilidade",
                  "Parecer conclusivo",
                  "Atendimento às Boas Práticas de Armazenagem",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-blue-600 shrink-0 mt-0.5"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-6 border-t border-slate-200">
                <motion.a
                  href={waLink("Quero solicitar um diagnóstico sobre o Plano Logística")}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full text-center py-3 px-4 bg-blue-600 text-white rounded-xl font-semibold text-sm"
                >
                  Solicitar Diagnóstico
                </motion.a>
              </div>
            </motion.div>

            {/* Plano Pharma & Health */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 rounded-3xl p-8 border-2 border-brand-primary/40 shadow-xl relative flex flex-col"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-brand-primary text-slate-900 px-4 py-1 rounded-full text-xs font-bold">
                  MAIS CONTRATADO
                </span>
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-primary/20 flex items-center justify-center">
                  <FlaskConical size={24} className="text-brand-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Plano Pharma &amp; Health
                </h3>
              </div>
              <p className="text-sm text-slate-500 mb-2">Ideal para</p>
              <p className="text-slate-700 text-sm mb-6">
                Laboratórios, distribuidoras, indústrias farmacêuticas,
                hospitais, centros de pesquisa e empresas reguladas pela
                ANVISA
              </p>
              <p className="text-sm text-slate-500 mb-3">
                Além dos itens do Plano Logística
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Estudos conforme RDC 430",
                  "RDC 653",
                  "MKT",
                  "Desvio padrão",
                  "Avaliação de excursões",
                  "Diagnóstico 360°",
                  "Recomendações de engenharia",
                  "Suporte técnico para auditorias",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-brand-primary shrink-0 mt-0.5"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-6 border-t border-slate-200">
                <motion.a
                  href={waLink("Quero solicitar um diagnóstico sobre o Plano Pharma & Health")}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full text-center py-3 px-4 bg-brand-primary text-slate-900 rounded-xl font-bold text-sm"
                >
                  Solicitar Diagnóstico
                </motion.a>
              </div>
            </motion.div>

            {/* Plano Cold Chain */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-slate-50 rounded-3xl p-8 border-2 border-slate-200 hover:border-slate-900/20 transition-all flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-slate-900/10 flex items-center justify-center">
                  <Snowflake size={24} className="text-slate-900" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Plano Cold Chain
                </h3>
              </div>
              <p className="text-sm text-slate-500 mb-2">Ideal para</p>
              <p className="text-slate-700 text-sm mb-6">
                Medicamentos termolábeis, vacinas, biológicos, câmaras frias,
                congelados e logística refrigerada
              </p>
              <p className="text-sm text-slate-500 mb-3">
                Além dos itens do Plano Pharma &amp; Health
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Estudos em temperaturas negativas",
                  "Recovery Test",
                  "Testes de abertura de portas",
                  "Simulação de carga máxima",
                  "Protocolos personalizados",
                  "Estudos especiais",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-slate-900 shrink-0 mt-0.5"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-6 border-t border-slate-200">
                <motion.a
                  href={waLink("Quero falar com um especialista sobre Qualificação Térmica Cold Chain")}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full text-center py-3 px-4 bg-slate-900 text-white rounded-xl font-semibold text-sm"
                >
                  Falar com um Especialista
                </motion.a>
              </div>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-slate-500 text-sm max-w-3xl mx-auto mt-12"
          >
            Os planos representam diferentes níveis de complexidade para
            facilitar a compreensão dos serviços. Cada estudo é desenvolvido
            conforme as características da operação, exigências regulatórias e
            protocolos específicos do cliente.
          </motion.p>
        </div>
      </section>

      {/* Faixa de imagem */}
      <ImageBand
        src="caminhao-refrigerado.jpg"
        alt="Caminhão refrigerado em doca de carga"
        eyebrow="Cadeia do frio"
        title="Da câmara fria ao caminhão, cada grau documentado."
        text="Mapeamento térmico com sensores calibrados e relatório pronto para auditoria."
        ctaLabel="Solicitar qualificação térmica"
        ctaHref={waLink("Quero solicitar uma qualificação térmica")}
      />

      {/* 5. O Diferencial AMG */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Search}>O Diferencial AMG</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              Engenharia antes da medição.
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-6 text-lg">
              A Qualificação Térmica não termina quando os sensores são
              retirados. O verdadeiro diferencial está na interpretação dos
              dados. O Diagnóstico 360° identifica a causa dos desvios e
              apresenta soluções de engenharia para eliminá-los.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {analysisPoints.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-3 bg-white rounded-xl p-5 border border-slate-200"
              >
                <CheckCircle2 size={20} className="text-brand-primary shrink-0" />
                <span className="text-slate-800 font-medium text-sm">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Por dentro do Relatório AMG */}
      <section className="overflow-hidden relative py-24 bg-slate-900">
        <SectionBg src="laboratorio.jpg" tone="dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={FileCheck}>Documentação Técnica</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Por dentro do Relatório AMG
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">
              Um relatório desenvolvido para resistir às auditorias mais
              exigentes.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {reportItems.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-5"
              >
                <CheckCircle2 size={18} className="text-brand-primary shrink-0" />
                <span className="text-white/90 font-medium text-sm">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Nossa Metodologia */}
      <section className="overflow-hidden relative py-24 bg-white">
        <SectionBg src="corredor-frio.jpg" tone="light" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Milestone}>Como Trabalhamos</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Nossa Metodologia
            </h2>
          </motion.div>

          <div className="relative">
            <div className="hidden md:block absolute top-6 left-0 right-0 h-0.5 bg-slate-200" />
            <div className="grid md:grid-cols-5 gap-8 md:gap-4">
              {methodologySteps.map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-brand-primary text-slate-900 font-bold flex items-center justify-center mb-4 relative z-10">
                    {index + 1}
                  </div>
                  <span className="text-slate-800 text-sm font-medium">
                    {step}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-16"
          >
            <motion.a
              href={waLink("Quero entender a metodologia da AMG para minha Qualificação Térmica")}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg"
            >
              <ArrowRight size={20} />
              Solicitar Diagnóstico Técnico
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* 8. Segmentos Atendidos */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Building2}>Mercados Atendidos</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Segmentos Atendidos
            </h2>
          </motion.div>

          <PhotoMosaic
            className="mb-12"
            items={[
              {src: "farmaceutica.jpg", alt: "Profissional em laboratório farmacêutico", label: "Indústria farmacêutica"},
              {src: "congelados.jpg", alt: "Produtos congelados armazenados", label: "Alimentícia e congelados"},
              {src: "cd-estantes.jpg", alt: "Centro de distribuição com estantes", label: "Centros de distribuição"},
              {src: "laboratorio.jpg", alt: "Prateleiras de laboratório", label: "Laboratórios e pesquisa"}
            ]}
          />

          <div className="flex flex-wrap justify-center gap-3">
            {segments.map((segment, index) => (
              <motion.span
                key={segment.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:border-brand-primary/40 transition-all"
              >
                <segment.icon size={16} className="text-brand-primary" />
                {segment.label}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Autoridade Técnica */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Award}>Autoridade Técnica</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              Muito mais do que monitoramento. Engenharia aplicada à
              conformidade.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: Users, title: "Equipe Multidisciplinar", description: "Profissionais com conhecimento das RDCs, das Boas Práticas de Armazenagem e dos processos industriais." },
              { icon: Search, title: "Diagnóstico Consultivo", description: "Engenharia aplicada com estudos personalizados para cada ambiente e operação." },
              { icon: ShieldCheck, title: "Atendimento Corporativo", description: "Suporte técnico contínuo, com foco exclusivo em empresas B2B." },
            ].map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-brand-primary/30 transition-all text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center mx-auto mb-6">
                  <point.icon size={32} className="text-brand-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {point.title}
                </h3>
                <p className="text-slate-600 text-sm">{point.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-x-8 gap-y-3 bg-slate-900 rounded-3xl p-8"
          >
            {authorityBadges.map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 text-white/80 text-sm"
              >
                <CheckCircle2 size={16} className="text-brand-primary" />
                {item}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 10. Processo de Atendimento */}
      <section className="overflow-hidden relative py-24 bg-slate-50">
        <SectionBg src="congelados.jpg" tone="light" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Workflow}>Do Primeiro Contato à Entrega</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Processo de Atendimento
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {processSteps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-3"
              >
                <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-5 py-4">
                  <span className="w-7 h-7 rounded-full bg-brand-primary/15 text-brand-primary font-bold text-xs flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span className="text-slate-800 font-medium text-sm">
                    {step}
                  </span>
                </div>
                {index < processSteps.length - 1 && (
                  <ArrowRight size={18} className="text-slate-300 hidden md:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Commitments ctaHref={whatsappHref("Quero solicitar uma qualificação térmica", "TERMICA")} ctaLabel="Solicitar qualificação térmica" />

      {/* 11. FAQ */}
      <section className="overflow-hidden py-24 bg-slate-900 relative">
        <SectionBg src="corredor-frio.jpg" tone="dark" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(240,196,45,0.05),transparent_50%)]" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={HelpCircle}>Dúvidas Frequentes</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Perguntas Frequentes
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                className={`rounded-2xl overflow-hidden border transition-all ${
                  openFaq === index
                    ? "bg-white/10 border-brand-primary/30"
                    : "bg-white/5 border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-white pr-4">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openFaq === index ? 180 : 0 }}
                    className="shrink-0"
                  >
                    <ChevronDown className="text-brand-primary" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-6"
                    >
                      <p className="text-white/70">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <motion.a
              href={waLink("Tenho uma dúvida sobre a Qualificação Térmica da minha empresa")}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-brand-primary text-slate-900 px-8 py-4 rounded-xl font-bold text-lg"
            >
              <MessageCircle size={20} />
              Falar com um Especialista
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Formulário de contato */}
      <LeadFormSection
        refCode="TERMICA"
        assunto="Qualificação térmica"
        title="Chegue na próxima auditoria com o estudo térmico em dia."
        text="Deixe seus dados e um engenheiro da AMG entra em contato para planejar o estudo."
        bullets={["Sensores calibrados RBC/Inmetro", "Relatório técnico pronto para auditoria", "Suporte depois da entrega"]}
      />

      {/* 12. CTA Final */}
      <section className="py-24 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-primary)]/80 relative overflow-hidden">
        <SectionBg src="cd-estantes.jpg" tone="brand" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-4">
              A conformidade técnica não pode ser construída retroativamente.
            </h2>
            <p className="text-[var(--slate-900)]/70 text-lg mb-8 max-w-2xl mx-auto">
              Quando uma auditoria acontece ou uma excursão de temperatura é
              identificada, não é possível reconstruir um histórico de
              monitoramento que nunca foi realizado. Antecipar a Qualificação
              Térmica é a forma mais segura de proteger seus produtos, atender
              às exigências regulatórias e reduzir riscos operacionais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href={waLink("Quero solicitar um Diagnóstico Técnico de Qualificação Térmica")}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-[var(--slate-900)] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl"
              >
                <MessageCircle size={20} />
                Solicitar Diagnóstico Técnico
              </motion.a>
            </div>
            <div className="mt-5">
              <CtaReassurance dark={false} />
            </div>
            <p className="text-[var(--slate-900)]/60 text-sm mt-6 flex items-center justify-center gap-2">
              <MapPin size={14} />
              AMG Soluções em Engenharia | Qualificação Térmica | Santa
              Catarina
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
