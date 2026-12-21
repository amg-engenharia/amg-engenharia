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
  Factory,
  Warehouse,
  Truck,
  Hospital,
  ShoppingBag,
  Layers,
  ClipboardCheck,
  FileCheck,
  Workflow,
  ShieldCheck,
  ShieldAlert,
  Milestone,
  Users,
  Award,
  ArrowRight,
  Sparkles,
  Phone,
  X,
  Search,
  Microscope,
  Droplets,
  Flame,
  FireExtinguisher,
  Siren,
  BellRing,
  Lightbulb,
  DoorClosed,
  Wind,
  Waves,
  Zap,
  Gauge,
  ClipboardList,
  MapPin,
  AlertTriangle,
  FlaskConical,
} from "lucide-react";
import Footer from "../../components/Footer";

const WHATSAPP_NUMBER = "554799700333";

function waLink(text: string) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    `${text} (ref. LAUDOS)`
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
              <FireExtinguisher size={16} className="text-[var(--brand-primary)]" />
              <span>Ensaios, laudos e comissionamento de sistemas preventivos</span>
            </div>
            <motion.a
              href={waLink("Quero solicitar um Diagnóstico Técnico")}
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

const methodSteps = [
  { icon: Search, label: "Inspeção Técnica" },
  { icon: ClipboardList, label: "Levantamento em Campo" },
  { icon: Gauge, label: "Ensaios" },
  { icon: Microscope, label: "Diagnóstico" },
  { icon: FileCheck, label: "Laudos" },
  { icon: ShieldCheck, label: "ART" },
  { icon: ClipboardCheck, label: "Plano de Correções" },
  { icon: Workflow, label: "Adequações" },
  { icon: Gauge, label: "Reensaios" },
  { icon: CheckCircle2, label: "Regularização" },
  { icon: Users, label: "Suporte Técnico" },
];

const systemsEvaluated = [
  "Sistema de Hidrantes",
  "Sistema de Sprinklers",
  "Bombas de Incêndio",
  "Casa de Bombas",
  "Reservatórios Técnicos",
  "Alarme de Incêndio",
  "Detecção Automática",
  "Iluminação de Emergência",
  "Sinalização de Emergência",
  "Pressurização de Escadas",
  "Controle de Fumaça",
  "Portas Corta-Fogo",
  "GLP",
  "Estanqueidade",
  "SPDA",
  "Extintores",
  "Sistemas de Espuma",
  "Ventilação Mecânica",
  "Exaustão",
  "Outros Sistemas Especiais",
];

const systemIcons = [
  Droplets,
  Waves,
  Gauge,
  Building2,
  Layers,
  BellRing,
  Siren,
  Lightbulb,
  ShieldAlert,
  Wind,
  Wind,
  DoorClosed,
  Flame,
  Droplets,
  Zap,
  FireExtinguisher,
  Waves,
  Wind,
  Wind,
  Sparkles,
];

const beyondTestsSteps = [
  "Diagnóstico",
  "Projetos",
  "Adequações",
  "Execução",
  "Reensaios",
  "Laudos Finais",
  "Regularização",
];

const differentials = [
  "Diagnóstico das causas",
  "Registros fotográficos",
  "Análise dos sistemas",
  "Memórias técnicas",
  "ART",
  "Recomendações",
  "Plano de ação",
  "Rastreabilidade",
  "Suporte técnico",
];

const methodologySteps = [
  "Contato",
  "Diagnóstico Inicial",
  "Inspeção",
  "Ensaios",
  "Tratamento Técnico",
  "Laudos",
  "Plano de Correções",
  "Adequações",
  "Reensaios",
  "Regularização",
  "Suporte",
];

const segments = [
  "Indústrias",
  "Centros Logísticos",
  "Centros de Distribuição",
  "Transportadoras",
  "Farmacêuticas",
  "Hospitais",
  "Metalúrgicas",
  "Alimentícias",
  "Químicas",
  "Plásticas",
  "Têxteis",
  "Shopping Centers",
  "Condomínios Empresariais",
  "Edificações Comerciais",
  "Empresas de Grande Porte",
];

const authorityPoints = [
  { icon: Users, title: "Equipe Multidisciplinar", description: "Experiência em PPCI, projetos preventivos e execução de sistemas sob uma única responsabilidade técnica." },
  { icon: Microscope, title: "Diagnóstico Técnico", description: "Avaliação real do funcionamento dos sistemas, não apenas o registro documental de uma vistoria." },
  { icon: ShieldCheck, title: "ART e Comissionamento", description: "Anotação de Responsabilidade Técnica, documentação completa e comissionamento de sistemas novos." },
];

const processSteps = [
  "Contato",
  "Diagnóstico",
  "Visita Técnica",
  "Planejamento",
  "Execução dos Ensaios",
  "Emissão dos Laudos",
  "Plano de Adequações",
  "Correções",
  "Reensaios",
  "Entrega Técnica",
  "Suporte",
];

const faqs = [
  {
    question: "Qual a validade dos laudos?",
    answer: "A validade varia conforme o sistema avaliado e as exigências do Corpo de Bombeiros (CBMSC). A AMG orienta o cliente sobre os prazos de cada ensaio e pode estruturar um plano de inspeções periódicas para manter a conformidade contínua.",
  },
  {
    question: "Quem pode emitir os ensaios?",
    answer: "Os ensaios e laudos da AMG são conduzidos por engenheiros habilitados, com emissão de ART, garantindo validade técnica e jurídica junto a órgãos fiscalizadores e seguradoras.",
  },
  {
    question: "Os ensaios atendem às exigências do CBMSC?",
    answer: "Sim. Todos os ensaios e laudos seguem as normas técnicas e os requisitos do Corpo de Bombeiros de Santa Catarina, dando suporte ao processo de regularização de PPCI e emissão de AVCB.",
  },
  {
    question: "Vocês emitem ART?",
    answer: "Sim. Como empresa de engenharia registrada no CREA, todas as etapas sob responsabilidade da AMG são acompanhadas de ART, garantindo segurança jurídica ao cliente.",
  },
  {
    question: "Vocês realizam apenas os ensaios?",
    answer: "Não. A AMG realiza o diagnóstico completo dos sistemas preventivos e, quando são identificadas não conformidades, pode assumir todo o processo de adequação, reensaio e regularização.",
  },
  {
    question: "O que acontece se forem encontradas não conformidades?",
    answer: "A AMG apresenta um diagnóstico técnico das causas, elabora um plano de correções e pode acompanhar ou executar as adequações necessárias até a aprovação em reensaio.",
  },
  {
    question: "Vocês executam as adequações necessárias?",
    answer: "Sim. A AMG pode conduzir todo o processo de adequação técnica dos sistemas preventivos, desde o projeto até a execução e o reensaio final.",
  },
  {
    question: "É necessário interromper a operação durante os testes?",
    answer: "Na maioria dos casos, não. Os ensaios são planejados para minimizar o impacto na operação, com cronogramas que respeitam turnos de produção e fluxos logísticos.",
  },
  {
    question: "Quanto tempo levam os ensaios?",
    answer: "O prazo varia conforme a quantidade e a complexidade dos sistemas avaliados. Após a visita técnica inicial, a AMG apresenta um cronograma detalhado para cada etapa do processo.",
  },
  {
    question: "Vocês realizam o comissionamento de sistemas novos?",
    answer: "Sim. A AMG realiza o comissionamento de sistemas preventivos recém-instalados, validando o funcionamento real de cada componente antes da entrada em operação.",
  },
  {
    question: "É possível contratar inspeções preventivas periódicas?",
    answer: "Sim. A AMG estrutura programas de inspeção periódica para manter os sistemas preventivos sempre operacionais e a documentação sempre atualizada.",
  },
  {
    question: "Vocês atendem auditorias e seguradoras?",
    answer: "Sim. Os laudos e relatórios técnicos da AMG são estruturados para atender auditorias internas, exigências de seguradoras e processos de certificação corporativa.",
  },
];

// ---- Page ----

export default function LaudosEEnsaiosPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-white)]">
      <FloatingWhatsApp href={whatsappHref("Olá! Vim pela página de Laudos e Ensaios e quero falar com um engenheiro", "LAUDOS")} />
      <StickyCTA />

      {/* 1. Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--slate-900)]">
        <div className="absolute inset-0">
          <Image
            src="/images/lp/laudos-hero.jpg"
            alt="Tubulações e válvulas de sistema hidráulico industrial"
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
              <FireExtinguisher size={16} className="text-[var(--brand-primary)]" />
              <span className="text-[var(--brand-primary)] font-medium text-sm">
                Engenharia de Segurança Contra Incêndio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Muito além de emitir laudos.{" "}
              <span className="text-[var(--brand-primary)]">
                Garantimos que seus sistemas preventivos funcionem
              </span>{" "}
              quando realmente forem necessários.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg sm:text-xl text-white/70 mb-4 max-w-3xl mx-auto"
            >
              A AMG realiza ensaios técnicos, laudos, inspeções, testes de
              desempenho e comissionamento de sistemas preventivos contra
              incêndio, entregando diagnósticos completos, documentação técnica
              e suporte para manter sua empresa em conformidade com as
              exigências do Corpo de Bombeiros, seguradoras e auditorias.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-sm text-white/50 mb-10 max-w-xl mx-auto"
            >
              Atendimento exclusivamente B2B — indústrias, edificações
              comerciais e empresas de grande porte.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-col items-center gap-4 mb-12"
            >
              <motion.a
                href={waLink("Quero solicitar um Diagnóstico Técnico")}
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
                "Engenharia Consultiva",
                "ART",
                "Ensaios Técnicos",
                "Diagnósticos Completos",
                "Atendimento Exclusivo B2B",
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

      {/* 2. O maior erro */}
      <section className="overflow-hidden relative py-24 bg-slate-50">
        <SectionBg src="tubulacao-pb.jpg" tone="light" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={X}>O Erro Mais Comum</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-4xl mx-auto leading-tight">
              Um documento não resolve um sistema preventivo.
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-red-500/5 rounded-3xl p-8 border border-red-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
                  <AlertTriangle size={24} className="text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  A realidade de quem contrata apenas um laudo
                </h3>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                Muitas empresas somente descobrem falhas em seus sistemas
                preventivos quando recebem uma notificação, passam por uma
                vistoria ou — no pior cenário — enfrentam uma emergência real.
              </p>
              <p className="text-slate-700 text-sm leading-relaxed">
                Um laudo apenas registra a condição encontrada naquele momento.
                Ele não explica por que o sistema falhou, nem garante que
                continuará funcionando amanhã.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 border border-slate-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-primary/15 flex items-center justify-center">
                  <ShieldCheck size={24} className="text-brand-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  A abordagem da AMG
                </h3>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                O verdadeiro desafio está em compreender as causas das
                inconformidades e garantir que todos os sistemas estejam
                realmente preparados para operar quando forem necessários.
              </p>
              <p className="text-slate-700 text-sm leading-relaxed">
                Por isso, a AMG atua{" "}
                <strong className="text-slate-900">
                  antes, durante e depois
                </strong>{" "}
                dos ensaios — diagnosticando causas, orientando adequações e
                acompanhando o processo até a regularização da edificação.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Diagnóstico rápido */}
      <QuickDiagnosis
        refCode="LAUDOS"
        title="Qual é a situação dos seus sistemas preventivos?"
        subtitle="Responda 2 perguntas e um engenheiro da AMG indica o caminho pelo WhatsApp."
        intro="Olá! Fiz o diagnóstico rápido na página de Laudos e Ensaios."
        questions={[
            { label: "Situação atual", options: ["Recebi notificação ou exigência", "Laudo vencendo ou vencido", "Exigência da seguradora ou auditoria", "Quero saber se o sistema funciona"] },
            { label: "Sistemas envolvidos", options: ["Hidrantes e sprinklers", "Alarme e detecção", "Bombas e reservatórios", "Vários sistemas / não sei"] }
        ]}
      />

      {/* 3. Método AMG 360° */}
      <section className="overflow-hidden relative py-24 bg-slate-900">
        <SectionBg src="valvulas.jpg" tone="dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={ShieldCheck}>Método AMG 360°</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Da inspeção à regularização. A AMG acompanha todo o processo.
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">
              A empresa conduz todas as etapas necessárias, do primeiro
              levantamento em campo ao suporte técnico contínuo.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {methodSteps.map((step, index) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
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
            className="bg-brand-primary/10 border border-brand-primary/20 rounded-2xl p-6 text-center max-w-3xl mx-auto"
          >
            <p className="text-white font-medium">
              O cliente possui uma única engenharia acompanhando todo o
              processo — da inspeção inicial à regularização final.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-10"
          >
            <motion.a
              href={waLink("Quero conhecer o Método AMG 360°")}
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
            <SectionTag icon={Layers}>Níveis de Atendimento</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Escolha o nível de atendimento ideal para sua operação
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Plano Essencial */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-50 rounded-3xl p-8 border-2 border-slate-200 hover:border-brand-primary/30 transition-all flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-500/15 flex items-center justify-center">
                  <ClipboardCheck size={24} className="text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Plano Essencial
                </h3>
              </div>
              <p className="text-sm text-slate-500 mb-2">Ideal para</p>
              <p className="text-slate-700 text-sm mb-6">
                Pequenas indústrias, centros comerciais, galpões simples e
                empresas com sistemas convencionais
              </p>
              <p className="text-sm text-slate-500 mb-3">Pode contemplar</p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Inspeção técnica",
                  "Ensaios obrigatórios",
                  "Laudos",
                  "ART",
                  "Relatório fotográfico",
                  "Diagnóstico inicial",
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
                <p className="text-sm text-slate-500 mb-4">
                  <strong className="text-slate-900">Objetivo:</strong>{" "}
                  Garantir a conformidade periódica dos sistemas preventivos.
                </p>
                <motion.a
                  href={waLink("Quero solicitar um diagnóstico sobre o Plano Essencial")}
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

            {/* Plano Operação Segura */}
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
                  <ShieldAlert size={24} className="text-brand-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Plano Operação Segura
                </h3>
              </div>
              <p className="text-sm text-slate-500 mb-2">Ideal para</p>
              <p className="text-slate-700 text-sm mb-6">
                Indústrias, centros logísticos, empresas de médio porte e
                operações com maior criticidade
              </p>
              <p className="text-sm text-slate-500 mb-3">
                Além dos itens do Plano Essencial
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Todos os ensaios preventivos",
                  "Diagnóstico completo",
                  "Plano de adequações",
                  "Acompanhamento técnico",
                  "Reensaios",
                  "Suporte até regularização",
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
                <p className="text-sm text-slate-500 mb-4">
                  <strong className="text-slate-900">Objetivo:</strong>{" "}
                  Garantir que todos os sistemas estejam preparados para
                  auditorias e vistorias.
                </p>
                <motion.a
                  href={waLink("Quero solicitar um diagnóstico sobre o Plano Operação Segura")}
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

            {/* Plano Engenharia Especializada */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-slate-50 rounded-3xl p-8 border-2 border-slate-200 hover:border-slate-900/20 transition-all flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-slate-900/10 flex items-center justify-center">
                  <FlaskConical size={24} className="text-slate-900" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Plano Engenharia Especializada
                </h3>
              </div>
              <p className="text-sm text-slate-500 mb-2">Ideal para</p>
              <p className="text-slate-700 text-sm mb-6">
                Grandes plantas industriais, hospitais, farmacêuticas,
                químicas e operações especiais
              </p>
              <p className="text-sm text-slate-500 mb-3">Pode contemplar</p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Sistemas especiais",
                  "Sprinklers",
                  "GLP",
                  "Bombas Diesel",
                  "Sistemas de espuma",
                  "Pressurização",
                  "Comissionamento",
                  "Engenharia consultiva",
                  "Gestão técnica completa",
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
                  href={waLink("Quero falar com um engenheiro sobre Engenharia Especializada em PPCI")}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full text-center py-3 px-4 bg-slate-900 text-white rounded-xl font-semibold text-sm"
                >
                  Falar com um Engenheiro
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
            Os planos representam diferentes níveis de complexidade e servem
            apenas como referência. Cada proposta é desenvolvida conforme os
            sistemas existentes, os requisitos normativos e as necessidades
            específicas da operação.
          </motion.p>
        </div>
      </section>

      {/* Faixa de imagem */}
      <ImageBand
        src="hidrante-agua.jpg"
        alt="Hidrante sendo testado com água"
        eyebrow="Ensaios em campo"
        title="Só o teste prova que o sistema funciona."
        text="Medimos pressão, vazão e desempenho real dos sistemas, com laudo técnico e ART."
        ctaLabel="Agendar ensaio técnico"
        ctaHref={waLink("Quero agendar um ensaio técnico")}
      />

      {/* 5. Quais sistemas avaliamos */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Gauge}>Escopo de Ensaios</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              Quais sistemas avaliamos
            </h2>
          </motion.div>

          <PhotoMosaic
            className="mb-12"
            items={[
              {src: "hidrante-valvulas.jpg", alt: "Válvulas de hidrante", label: "Hidrantes e sprinklers"},
              {src: "acionador-alarme.jpg", alt: "Acionador manual de alarme de incêndio", label: "Alarme e detecção"},
              {src: "extintor.jpg", alt: "Extintor de incêndio na parede", label: "Extintores e sinalização"},
              {src: "mangueiras.jpg", alt: "Mangueiras de incêndio organizadas", label: "Mangueiras e casa de bombas"}
            ]}
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {systemsEvaluated.map((item, index) => {
              const Icon = systemIcons[index] ?? Gauge;
              return (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.02 }}
                  className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-brand-primary/30 hover:shadow-lg transition-all flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-primary/10 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-brand-primary" />
                  </div>
                  <span className="text-slate-800 font-medium text-sm">
                    {item}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <motion.a
              href={waLink("Quero saber quais sistemas se aplicam à minha operação")}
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

      {/* 6. Muito além dos ensaios */}
      <section className="overflow-hidden relative py-24 bg-slate-900">
        <SectionBg src="tubulacao-industrial.jpg" tone="dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Microscope}>Da Causa à Solução</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Encontramos a causa do problema e ajudamos a resolvê-lo.
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">
              Quando são identificadas inconformidades, a AMG pode assumir toda
              a sequência do processo — eliminando retrabalhos e reduzindo o
              tempo até a aprovação.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {beyondTestsSteps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex items-center gap-3"
              >
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-5 py-4">
                  <span className="w-7 h-7 rounded-full bg-brand-primary/20 text-brand-primary font-bold text-xs flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span className="text-white font-medium text-sm">
                    {step}
                  </span>
                </div>
                {index < beyondTestsSteps.length - 1 && (
                  <ArrowRight size={18} className="text-white/20 hidden md:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. O Diferencial AMG */}
      <section className="overflow-hidden relative py-24 bg-white">
        <SectionBg src="medicao-tecnica.jpg" tone="light" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Award}>O Diferencial AMG</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              Engenharia antes do relatório.
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-6 text-lg">
              Os laudos da AMG não apresentam apenas resultados. Eles entregam
              interpretação técnica.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {differentials.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-3 bg-slate-50 rounded-xl p-5 border border-slate-200"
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

      {/* 8. Metodologia */}
      <section className="overflow-hidden relative py-24 bg-slate-50">
        <SectionBg src="planta-azul.jpg" tone="light" />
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
            <div className="grid md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-4">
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
              href={waLink("Quero entender a metodologia da AMG para meus sistemas preventivos")}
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

      {/* 9. Segmentos Atendidos */}
      <section className="py-24 bg-white">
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

          <div className="flex flex-wrap justify-center gap-3">
            {segments.map((segment, index) => (
              <motion.span
                key={segment}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                className="px-5 py-3 rounded-full bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium hover:border-brand-primary/40 transition-all"
              >
                {segment}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* AMG em campo - fotos reais */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Ensaios feitos em campo
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-4 text-lg">
              Registros reais de ensaios executados pela equipe AMG.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <figure className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/lp/laudos-teste-pressao.jpg"
                alt="Ensaio de pressão em rede hidráulica com manômetro"
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 to-transparent p-5 text-sm font-medium text-white">
                Ensaio de pressão na rede de hidrantes
              </figcaption>
            </figure>
            <figure className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/lp/laudos-manometro.jpg"
                alt="Manômetro usado em ensaio de estanqueidade"
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 to-transparent p-5 text-sm font-medium text-white">
                Leitura de manômetro em ensaio de estanqueidade
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 10. Autoridade Técnica */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Award}>Autoridade Técnica</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Ensaios desenvolvidos por quem conhece todo o sistema preventivo.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {authorityPoints.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-white rounded-2xl p-8 border border-slate-200 hover:border-brand-primary/30 transition-all text-center"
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
            {[
              "Experiência em PPCI",
              "Projetos Preventivos",
              "Execução de Sistemas",
              "Diagnóstico Técnico",
              "Comissionamento",
              "ART",
              "Documentação",
              "Atendimento exclusivo B2B",
            ].map((item) => (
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

      {/* 11. Processo de Atendimento */}
      <section className="overflow-hidden relative py-24 bg-white">
        <SectionBg src="tubulacao-industrial.jpg" tone="light" />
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

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {processSteps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="flex items-center gap-4 bg-slate-50 rounded-xl p-5 border border-slate-200"
              >
                <span className="w-9 h-9 rounded-lg bg-brand-primary/15 text-brand-primary font-bold text-sm flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <span className="text-slate-800 font-medium text-sm">
                  {step}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Commitments ctaHref={whatsappHref("Quero agendar um ensaio técnico", "LAUDOS")} ctaLabel="Agendar ensaio técnico" />

      {/* 12. FAQ */}
      <section className="overflow-hidden py-24 bg-slate-900 relative">
        <SectionBg src="extintores.jpg" tone="dark" />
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
              href={waLink("Tenho uma dúvida sobre os sistemas preventivos da minha empresa")}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-brand-primary text-slate-900 px-8 py-4 rounded-xl font-bold text-lg"
            >
              <MessageCircle size={20} />
              Falar com um Engenheiro
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Formulário de contato */}
      <LeadFormSection
        refCode="LAUDOS"
        assunto="Laudos e ensaios"
        title="Descubra se os seus sistemas preventivos funcionam de verdade."
        text="Deixe seus dados e um engenheiro da AMG entra em contato para planejar os ensaios."
        bullets={["Ensaios em campo com laudo e ART", "Plano de correções, não só um documento", "Acompanhamento até a regularização"]}
      />

      {/* 13. CTA Final */}
      <section className="py-24 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-primary)]/80 relative overflow-hidden">
        <SectionBg src="hidrante-valvulas.jpg" tone="brand" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-4">
              Um sistema preventivo só é confiável quando funciona de verdade.
            </h2>
            <p className="text-[var(--slate-900)]/70 text-lg mb-8 max-w-2xl mx-auto">
              Ensaios e laudos não existem apenas para atender exigências
              legais. Eles comprovam que cada componente do sistema preventivo
              responderá corretamente quando necessário, protegendo pessoas,
              patrimônio e a continuidade operacional da empresa. Com a AMG,
              você conta com uma engenharia especializada que acompanha todo o
              processo, da inspeção inicial à regularização final.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href={waLink("Quero solicitar um Diagnóstico Técnico")}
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
              AMG Soluções em Engenharia | Ensaios e Laudos PPCI | Santa
              Catarina
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
