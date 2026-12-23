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
  Warehouse,
  Truck,
  Hospital,
  GraduationCap,
  ShoppingBag,
  Hotel,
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
  Gauge,
  FireExtinguisher,
  BellRing,
  Lightbulb,
  Signpost,
  CalendarX,
  FileWarning,
  Droplets,
  Hourglass,
  Receipt,
  Ban,
  Scale,
  PencilRuler,
  Wrench,
  ClipboardList,
  FlaskConical,
  MapPin,
  Zap,
  PlugZap,
} from "lucide-react";
import Footer from "../../components/Footer";

const WHATSAPP_NUMBER = "554799700333";

function waLink(text: string) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    `${text} (ref. PPCI)`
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
              <ShieldCheck size={16} className="text-[var(--brand-primary)]" />
              <span>Engenharia para regularização do Sistema Preventivo Contra Incêndio</span>
            </div>
            <motion.a
              href={waLink("Quero solicitar um Diagnóstico Técnico de PPCI")}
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

const painPoints = [
  { icon: FileWarning, label: "Empresa notificada" },
  { icon: CalendarX, label: "AVCB vencido" },
  { icon: Search, label: "Projeto desatualizado" },
  { icon: Building2, label: "Mudanças na edificação" },
  { icon: Droplets, label: "Hidrantes sem pressão" },
  { icon: BellRing, label: "Sistema de alarme inadequado" },
  { icon: Lightbulb, label: "Iluminação de emergência irregular" },
  { icon: Signpost, label: "Sinalização incorreta" },
  { icon: Hourglass, label: "Atraso na liberação da obra" },
  { icon: Receipt, label: "Multas" },
  { icon: Ban, label: "Interdição" },
  { icon: Scale, label: "Responsabilidade civil" },
];

const fullProcessBlocks = [
  { icon: PencilRuler, label: "Projeto Preventivo" },
  { icon: Wrench, label: "Execução" },
  { icon: Workflow, label: "Adequações" },
  { icon: ShieldCheck, label: "Regularização" },
  { icon: Gauge, label: "Testes" },
  { icon: FileCheck, label: "Laudos" },
  { icon: Search, label: "Inspeções" },
  { icon: Users, label: "Consultoria" },
  { icon: ClipboardCheck, label: "Acompanhamento junto ao Corpo de Bombeiros" },
];

const analysisPoints = [
  "Arquitetura",
  "Uso da edificação",
  "Carga de incêndio",
  "Fluxo de pessoas",
  "Rotas de fuga",
  "Instalações existentes",
  "Compatibilização elétrica",
  "Compatibilização hidráulica",
  "Normas do Corpo de Bombeiros",
  "Normas ABNT",
];

const methodologySteps = [
  "Diagnóstico Técnico",
  "Levantamento em Campo",
  "Estudo Normativo",
  "Desenvolvimento do Projeto",
  "Aprovação",
  "Execução",
  "Testes",
  "Vistoria",
  "Entrega Técnica",
  "Suporte Pós Aprovação",
];

const specializedServices = [
  "Projeto Preventivo",
  "Execução Completa",
  "Sprinklers",
  "Casa de Bombas",
  "Adequações",
  "Regularização",
  "Renovação",
  "Laudos Técnicos",
  "Testes Hidráulicos",
  "Testes Operacionais",
  "Inspeções",
  "Consultoria",
  "Assessoria junto ao Corpo de Bombeiros",
];

const serviceIcons = [
  PencilRuler,
  Wrench,
  Droplets,
  Gauge,
  Workflow,
  ShieldCheck,
  CalendarX,
  FileCheck,
  Droplets,
  Gauge,
  Search,
  Users,
  ClipboardCheck,
];

const segments = [
  { icon: Warehouse, label: "Indústrias" },
  { icon: Warehouse, label: "Galpões" },
  { icon: Truck, label: "Centros Logísticos" },
  { icon: Hospital, label: "Hospitais" },
  { icon: FlaskConical, label: "Laboratórios" },
  { icon: FlaskConical, label: "Farmacêuticas" },
  { icon: Hotel, label: "Hotéis" },
  { icon: Building2, label: "Condomínios" },
  { icon: Building2, label: "Edifícios Comerciais" },
  { icon: ShoppingBag, label: "Shopping Centers" },
  { icon: Building2, label: "Centros Empresariais" },
  { icon: ShoppingBag, label: "Supermercados" },
  { icon: GraduationCap, label: "Universidades" },
  { icon: GraduationCap, label: "Escolas" },
];

const authorityPoints = [
  { icon: Users, title: "Equipe de Engenharia", description: "Atuação multidisciplinar com experiência industrial e compatibilização entre todas as disciplinas do projeto." },
  { icon: FileCheck, title: "Conhecimento das Normas", description: "Domínio das exigências do Corpo de Bombeiros Militar e das normas ABNT aplicáveis a cada tipo de edificação." },
  { icon: ShieldCheck, title: "Foco em Conformidade", description: "Soluções personalizadas com acompanhamento técnico contínuo, da aprovação ao suporte pós-entrega." },
];

const processSteps = [
  "Contato",
  "Diagnóstico",
  "Visita Técnica",
  "Proposta",
  "Projeto",
  "Execução",
  "Testes",
  "Aprovação",
  "Suporte",
];

const electricalForPpci = [
  "Alarme e detecção de incêndio",
  "Iluminação de emergência",
  "Alimentação elétrica da casa de bombas",
  "Projeto elétrico compatibilizado com o PPCI",
];

const electricalGeneral = [
  "Instalações elétricas de baixa e alta tensão",
  "Subestação",
  "Automação elétrica e industrial",
  "Adequação de instalações existentes",
];

const faqs = [
  {
    question: "Vocês projetam e instalam sprinklers?",
    answer: "Sim. A AMG atende todos os sistemas do PPCI de um galpão: sprinklers, casa de bombas, rede de hidrantes, alarme e detecção, iluminação e sinalização de emergência e extintores, do projeto à aprovação no Corpo de Bombeiros.",
  },
  {
    question: "A AMG faz a parte elétrica do PPCI?",
    answer: "Sim. Alarme e detecção, iluminação de emergência e a alimentação elétrica da casa de bombas fazem parte do mesmo projeto, executados pela mesma equipe. A AMG também atende instalações elétricas em geral: baixa e alta tensão, subestação e automação.",
  },
  {
    question: "Meu AVCB venceu. O que fazer?",
    answer: "A AMG realiza um diagnóstico técnico da edificação para identificar o que ainda atende às normas vigentes e o que precisa de adequação, conduzindo todo o processo até a renovação do AVCB junto ao Corpo de Bombeiros Militar.",
  },
  {
    question: "Quanto tempo demora?",
    answer: "O prazo depende da complexidade da edificação e dos sistemas exigidos. Após a visita técnica inicial, a AMG apresenta um cronograma detalhado com prazos realistas para projeto, execução e aprovação.",
  },
  {
    question: "Minha empresa pode continuar funcionando?",
    answer: "Na maioria dos casos, sim. O diagnóstico, o projeto e grande parte da execução são planejados para não interromper a operação, com cronogramas que respeitam os turnos de produção da empresa.",
  },
  {
    question: "Vocês fazem somente projetos?",
    answer: "Não. A AMG desenvolve o projeto preventivo e também conduz a execução completa, as adequações, os testes, os laudos e o acompanhamento até a aprovação final.",
  },
  {
    question: "Vocês executam também?",
    answer: "Sim. A AMG executa os sistemas preventivos especificados em projeto, garantindo compatibilidade entre engenharia e execução, sob uma única responsabilidade técnica.",
  },
  {
    question: "Vocês acompanham a vistoria?",
    answer: "Sim. A AMG acompanha tecnicamente a vistoria do Corpo de Bombeiros Militar, representando o cliente e respondendo às exigências técnicas em tempo real.",
  },
  {
    question: "Vocês resolvem notificações?",
    answer: "Sim. A AMG analisa a notificação recebida, elabora o plano técnico de regularização e conduz o processo até a resolução junto ao órgão fiscalizador.",
  },
  {
    question: "Meu prédio é antigo. Preciso trocar tudo?",
    answer: "Não necessariamente. O diagnóstico técnico identifica o que já atende às normas e o que realmente precisa de adequação, evitando investimentos desnecessários.",
  },
  {
    question: "Vocês fazem apenas laudos?",
    answer: "Não. Os laudos são parte de um processo mais amplo, que pode incluir projeto, execução, adequações e regularização, conforme a necessidade identificada no diagnóstico.",
  },
  {
    question: "Quanto custa um PPCI?",
    answer: "O investimento varia conforme a área, o uso da edificação, a carga de incêndio e os sistemas exigidos. A AMG apresenta uma proposta técnica detalhada após o diagnóstico inicial.",
  },
  {
    question: "Como saber quais sistemas são obrigatórios?",
    answer: "Os sistemas obrigatórios dependem da classificação, da área construída, da altura e do uso da edificação, conforme os critérios do Corpo de Bombeiros Militar. A AMG realiza esse enquadramento técnico no diagnóstico.",
  },
  {
    question: "Quanto tempo leva uma regularização?",
    answer: "Cada regularização tem um prazo próprio, definido conforme a complexidade da edificação e o volume de adequações necessárias. A AMG apresenta esse prazo já na proposta técnica, após o diagnóstico.",
  },
];

// ---- Page ----

export default function PpciPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-white)]">
      <FloatingWhatsApp href={whatsappHref("Olá! Vim pela página de PPCI e quero falar com um engenheiro", "PPCI")} />
      <StickyCTA />

      {/* 1. Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--slate-900)]">
        <div className="absolute inset-0">
          <Image
            src="/images/lp/ppci-hero.jpg"
            alt="Rede de sprinklers e tubulação de combate a incêndio"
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
              Notificação dos Bombeiros, atestado vencido ou obra nova?{" "}
              <span className="text-[var(--brand-primary)]">
                A AMG regulariza seu PPCI
              </span>{" "}
              do projeto à vistoria.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg sm:text-xl text-white/70 mb-4 max-w-3xl mx-auto"
            >
              Projeto, hidrantes, sprinklers, alarme, iluminação de emergência
              e a parte elétrica, executados pela mesma equipe e acompanhados
              até a aprovação no Corpo de Bombeiros Militar.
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
                href={waLink("Quero solicitar um Diagnóstico Técnico de PPCI")}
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
                "Projetos",
                "Execução",
                "Regularização",
                "Laudos",
                "Aprovação",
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

      {/* 2. Seção de Empatia */}
      <section className="overflow-hidden relative py-24 bg-slate-50">
        <SectionBg src="planta-azul.jpg" tone="light" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={ShieldAlert}>Situações Mais Comuns do que Parecem</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              Problemas no Sistema Preventivo acontecem — e custam caro quando
              descobertos tarde demais.
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-6 text-lg">
              Situações como estas são muito mais frequentes do que parecem, e
              raramente são percebidas antes de uma notificação ou vistoria.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {painPoints.map((item, index) => (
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
        refCode="PPCI"
        title="Como está o PPCI da sua empresa?"
        subtitle="Responda 2 perguntas e receba a orientação de um engenheiro da AMG pelo WhatsApp."
        intro="Olá! Fiz o diagnóstico rápido na página de PPCI."
        questions={[
            { label: "Situação atual", options: ["AVCB vencido ou vencendo", "Recebi notificação dos Bombeiros", "Obra nova ou ampliação", "Mudança de uso da edificação", "Não sei se estou regular"] },
            { label: "Tipo de edificação", options: ["Indústria ou galpão", "Centro logístico", "Comércio ou escritórios", "Hospital, laboratório ou escola"] }
        ]}
      />

      {/* 3. A AMG Resolve Todo o Processo */}
      <section className="overflow-hidden relative py-24 bg-slate-900">
        <SectionBg src="caixa-hidrante.jpg" tone="dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={ShieldCheck}>Solução Completa</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              A AMG resolve todo o processo do PPCI.
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">
              Nenhum serviço isolado. A AMG entrega uma solução completa, com
              uma única engenharia responsável do início ao fim.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mb-12">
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
              href={waLink("Quero conhecer a solução completa de PPCI da AMG")}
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
              Escolha a solução ideal para seu empreendimento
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
              <p className="text-sm text-slate-500 mb-2">Destinado a</p>
              <p className="text-slate-700 text-sm mb-6">
                Pequenas empresas, galpões e edificações com baixa
                complexidade
              </p>
              <p className="text-sm text-slate-500 mb-3">Pode contemplar</p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Projeto Preventivo",
                  "Extintores",
                  "Iluminação de Emergência",
                  "Sinalização",
                  "Rotas de Fuga",
                  "Saídas de Emergência",
                  "Documentação Técnica",
                  "Aprovação junto ao Corpo de Bombeiros",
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
                  href={waLink("Quero solicitar um diagnóstico sobre o Plano Essencial de PPCI")}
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

            {/* Plano Corporativo */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 rounded-3xl p-8 border-2 border-brand-primary/40 shadow-xl relative flex flex-col"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-brand-primary text-slate-900 px-4 py-1 rounded-full text-xs font-bold">
                  MAIS PROCURADO
                </span>
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-primary/20 flex items-center justify-center">
                  <Building2 size={24} className="text-brand-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Plano Corporativo
                </h3>
              </div>
              <p className="text-sm text-slate-500 mb-2">Indicado para</p>
              <p className="text-slate-700 text-sm mb-6">
                Indústrias, centros logísticos e empreendimentos de maior
                porte
              </p>
              <p className="text-sm text-slate-500 mb-3">
                Além dos itens do Plano Essencial
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Rede de Hidrantes",
                  "Reservatórios",
                  "Casa de Bombas",
                  "Alarmes",
                  "Detectores",
                  "Compartimentação",
                  "Portas Corta-Fogo",
                  "Compatibilização de Projetos",
                  "Execução Completa",
                  "Testes Operacionais",
                  "Acompanhamento Técnico",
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
                  href={waLink("Quero solicitar um diagnóstico sobre o Plano Corporativo de PPCI")}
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
              <p className="text-sm text-slate-500 mb-2">Destinado a</p>
              <p className="text-slate-700 text-sm mb-6">
                Empreendimentos com riscos especiais: caldeiras, GLP,
                inflamáveis, produtos químicos, cabines de pintura, fornalhas
                e processos industriais especiais
              </p>
              <p className="text-sm text-slate-500 mb-3">Pode contemplar</p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Estudos de Engenharia",
                  "Análise de Riscos",
                  "Compatibilização Multidisciplinar",
                  "Projetos Especiais",
                  "Sistemas Personalizados",
                  "Suporte Técnico Integral",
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
                  href={waLink("Quero falar com um especialista sobre Engenharia Especializada em PPCI")}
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
            Os planos representam níveis de complexidade para facilitar a
            compreensão dos serviços. A definição dos sistemas obrigatórios
            depende das características da edificação e dos critérios
            estabelecidos pelo Corpo de Bombeiros Militar.
          </motion.p>
        </div>
      </section>

      {/* Faixa de imagem */}
      <ImageBand
        src="extintores.jpg"
        alt="Extintores de incêndio alinhados na parede"
        eyebrow="Aprovação no Corpo de Bombeiros"
        title="Do levantamento ao certificado, com uma equipe só."
        text="Cuidamos do levantamento, do projeto, da execução e da vistoria até o certificado sair."
        ctaLabel="Solicitar diagnóstico técnico"
        ctaHref={waLink("Quero solicitar um diagnóstico do meu PPCI")}
      />

      {/* 5. Nosso Diferencial */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Search}>Nosso Diferencial</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              Engenharia antes da instalação.
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-6 text-lg">
              A AMG não começa instalando equipamentos. Primeiro, entende
              completamente a edificação. Muitos problemas de aprovação surgem
              justamente pela falta dessa análise integrada.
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

      {/* 6. Nossa Metodologia */}
      <section className="overflow-hidden relative py-24 bg-white">
        <SectionBg src="plantas.jpg" tone="light" />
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
              href={waLink("Quero entender a metodologia da AMG para o PPCI da minha empresa")}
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

      {/* 7. Serviços Especializados */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Wrench}>Escopo de Atuação</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              Serviços Especializados
            </h2>
          </motion.div>

          <PhotoMosaic
            className="mb-12"
            items={[
              {src: "coletor-hidrantes.jpg", alt: "Coletor de hidrantes vermelho", label: "Hidrantes"},
              {src: "alarme.jpg", alt: "Alarme de incêndio na parede", label: "Alarme e detecção"},
              {src: "mangueiras.jpg", alt: "Mangueiras de incêndio", label: "Mangueiras e abrigos"},
              {src: "extintor.jpg", alt: "Extintor de incêndio", label: "Extintores"}
            ]}
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {specializedServices.map((item, index) => {
              const Icon = serviceIcons[index] ?? ShieldCheck;
              return (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.03 }}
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
        </div>
      </section>

      {/* 7b. Elétrica */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <SectionTag icon={Zap}>Engenharia Elétrica</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              A parte elétrica do PPCI e da sua empresa, com a mesma equipe
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-4">
              Alarme, iluminação de emergência e bombas de incêndio dependem de uma elétrica bem projetada. A AMG cuida disso junto com o preventivo, e também das instalações elétricas da operação.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: BellRing, title: "Elétrica para o PPCI", items: electricalForPpci },
              { icon: PlugZap, title: "Elétrica industrial e predial", items: electricalGeneral },
            ].map((col, i) => (
              <motion.div
                key={col.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-200"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                    <col.icon size={22} className="text-brand-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{col.title}</h3>
                </div>
                <ul className="space-y-3">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-slate-700">
                      <CheckCircle2 size={18} className="text-brand-primary mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <motion.a
              href={waLink("Quero falar sobre a parte elétrica da minha empresa")}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg"
            >
              <ArrowRight size={20} />
              Falar sobre a parte elétrica
            </motion.a>
          </div>
        </div>
      </section>

      {/* 8. Quem Atendemos */}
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
              Quem Atendemos
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3">
            {segments.map((segment, index) => (
              <motion.span
                key={segment.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium hover:border-brand-primary/40 transition-all"
              >
                <segment.icon size={16} className="text-brand-primary" />
                {segment.label}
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
              A AMG em campo
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-4 text-lg">
              Registros reais de testes feitos pela nossa equipe em sistemas preventivos de clientes.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <figure className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/lp/ppci-teste-alarme.jpg"
                alt="Teste de nível sonoro do alarme de incêndio com decibelímetro"
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 to-transparent p-5 text-sm font-medium text-white">
                Teste do alarme de incêndio com decibelímetro
              </figcaption>
            </figure>
            <figure className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/lp/laudos-teste-pressao.jpg"
                alt="Teste de pressão na rede de hidrantes com manômetro"
                fill
                sizes="(min-width: 768px) 40vw, 90vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 to-transparent p-5 text-sm font-medium text-white">
                Teste de pressão na rede de hidrantes
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 9. Autoridade Técnica */}
      <section className="overflow-hidden relative py-24 bg-slate-900">
        <SectionBg src="plantas.jpg" tone="dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Award}>Autoridade Técnica</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Atuação multidisciplinar em engenharia contra incêndio.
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
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-brand-primary/30 transition-all text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-brand-primary/15 flex items-center justify-center mx-auto mb-6">
                  <point.icon size={32} className="text-brand-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {point.title}
                </h3>
                <p className="text-white/60 text-sm">{point.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-x-8 gap-y-3 bg-white/5 border border-white/10 rounded-3xl p-8"
          >
            {[
              "Equipe de Engenharia",
              "Experiência Industrial",
              "Compatibilização entre disciplinas",
              "Conhecimento das normas",
              "Soluções personalizadas",
              "Foco em conformidade",
              "Acompanhamento técnico",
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

      {/* 10. Processo de Atendimento */}
      <section className="overflow-hidden relative py-24 bg-white">
        <SectionBg src="coletor-hidrantes.jpg" tone="light" />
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
                <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-5 py-4">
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

      <Commitments ctaHref={whatsappHref("Quero regularizar o PPCI da minha empresa", "PPCI")} ctaLabel="Falar com um especialista em PPCI" />

      {/* 11. FAQ */}
      <section className="overflow-hidden py-24 bg-slate-900 relative">
        <SectionBg src="hidrante-agua.jpg" tone="dark" />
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
              href={waLink("Tenho uma dúvida sobre o PPCI da minha empresa")}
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
        refCode="PPCI"
        assunto="PPCI"
        title="Regularize o PPCI da sua empresa com quem resolve tudo."
        text="Deixe seus dados e um engenheiro da AMG entra em contato para avaliar a sua edificação."
        bullets={["Do levantamento à aprovação no Corpo de Bombeiros", "Projeto, execução, testes e vistoria", "Proposta com escopo, prazo e preço por escrito"]}
      />

      {/* 12. CTA Final */}
      <section className="py-24 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-primary)]/80 relative overflow-hidden">
        <SectionBg src="extintores.jpg" tone="brand" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-4">
              Evite que problemas no Sistema Preventivo comprometam a operação
              da sua empresa.
            </h2>
            <p className="text-[var(--slate-900)]/70 text-lg mb-8 max-w-2xl mx-auto">
              Quanto antes um diagnóstico técnico for realizado, menores tendem
              a ser os custos de adequação e menores os riscos de multas,
              notificações, atrasos ou interdições.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href={waLink("Quero solicitar um Diagnóstico Técnico de PPCI")}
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
              AMG Soluções em Engenharia | Sistema Preventivo Contra Incêndio
              (PPCI) | Santa Catarina
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
