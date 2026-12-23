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
  Layers,
  PencilRuler,
  ClipboardCheck,
  FileCheck,
  Workflow,
  Compass,
  ShieldCheck,
  Network,
  Milestone,
  Users,
  TrendingUp,
  Award,
  ArrowRight,
  Sparkles,
  Phone,
  X,
  GitCompare,
  Boxes,
  Zap,
  Flame,
  Droplets,
  Ruler,
  Route as RouteIcon,
  ClipboardList,
  Settings2,
  HardHat,
  MapPin,
} from "lucide-react";
import Footer from "../../components/Footer";

const WHATSAPP_NUMBER = "554799700333";

function waLink(text: string) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    `${text} (ref. GALPAO)`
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
              <Building2 size={16} className="text-[var(--brand-primary)]" />
              <span>Engenharia consultiva Turn Key para empreendimentos industriais</span>
            </div>
            <motion.a
              href={waLink("Quero solicitar um Estudo de Viabilidade")}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 bg-[var(--brand-primary)] text-[var(--slate-900)] px-4 py-2 rounded-lg font-semibold text-sm shrink-0"
            >
              <Phone size={16} />
              <span className="hidden sm:inline">Solicitar Estudo de Viabilidade</span>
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

const fragmentedDisciplines = [
  "Projeto arquitetônico",
  "Projetos complementares",
  "Terraplenagem",
  "Fundações",
  "Piso industrial",
  "Cobertura",
  "Fechamentos",
  "Instalações elétricas",
  "Instalações hidráulicas",
  "SPDA",
  "PPCI",
  "Sprinklers e hidrantes",
  "GLP",
  "Urbanização",
  "Licenciamentos",
  "Acabamentos",
  "Entrega técnica",
];

const fragmentedConsequences = [
  "Retrabalhos entre fornecedores",
  "Atrasos por falta de coordenação",
  "Conflitos de responsabilidade técnica",
  "Aditivos contratuais não previstos",
  "Falta de compatibilização entre projetos",
  "Custos inesperados ao longo da obra",
];

const fullScopeSteps = [
  { icon: Compass, label: "Estudo de Viabilidade" },
  { icon: PencilRuler, label: "Projeto Arquitetônico" },
  { icon: Layers, label: "Projetos Complementares" },
  { icon: Boxes, label: "Compatibilização BIM" },
  { icon: FileCheck, label: "Licenciamento" },
  { icon: HardHat, label: "Terraplenagem" },
  { icon: Building2, label: "Fundações" },
  { icon: Factory, label: "Estrutura" },
  { icon: Warehouse, label: "Cobertura" },
  { icon: Ruler, label: "Fechamentos" },
  { icon: Settings2, label: "Pisos Industriais" },
  { icon: Zap, label: "Instalações" },
  { icon: Flame, label: "PPCI" },
  { icon: Droplets, label: "GLP" },
  { icon: Network, label: "Utilidades" },
  { icon: RouteIcon, label: "Urbanização" },
  { icon: Sparkles, label: "Acabamentos" },
  { icon: ClipboardCheck, label: "Comissionamento" },
  { icon: CheckCircle2, label: "Entrega das Chaves" },
];

const deliverableCards = [
  "Estudo de Viabilidade",
  "Projeto Arquitetônico",
  "Projetos Complementares",
  "Terraplenagem",
  "Fundações",
  "Estrutura",
  "Cobertura",
  "Fechamentos",
  "Piso Industrial",
  "Instalações Elétricas",
  "Instalações Hidráulicas",
  "SPDA",
  "PPCI",
  "Sprinklers e Hidrantes",
  "GLP",
  "Utilidades",
  "Urbanização",
  "Paisagismo",
  "Acabamentos",
  "Comissionamento",
  "Entrega das Chaves",
];

const growthPoints = [
  { icon: Boxes, title: "Expansão modular", description: "Estrutura projetada para crescer por módulos, sem retrabalho na base já construída." },
  { icon: ClipboardList, title: "Reserva de capacidade", description: "Fundações e estrutura dimensionadas para suportar cargas futuras previstas." },
  { icon: Truck, title: "Docas futuras", description: "Layout logístico preparado para ampliação do número de docas conforme a demanda." },
  { icon: Factory, title: "Novas linhas", description: "Infraestrutura de utilidades pronta para receber novas linhas de produção." },
  { icon: Ruler, title: "Pé-direito adequado", description: "Altura dimensionada para armazenagem vertical e equipamentos futuros." },
  { icon: Workflow, title: "Fluxo logístico", description: "Circulação interna projetada para absorver aumento de volume sem gargalos." },
];

const comparisonRows = [
  {
    topic: "Escopo de atuação",
    precast: "Fornecimento e montagem da estrutura",
    amg: "Empreendimento completo, da viabilidade à entrega das chaves",
  },
  {
    topic: "Responsabilidade técnica",
    precast: "Restrita à estrutura fornecida",
    amg: "Coordenação técnica de todas as disciplinas envolvidas",
  },
  {
    topic: "Tecnologia construtiva",
    precast: "Pré-moldado, por padrão de fabricação",
    amg: "Definida tecnicamente: pré-moldado, metálica, concreto moldado ou soluções híbridas",
  },
  {
    topic: "Compatibilização de projetos",
    precast: "Não contemplada",
    amg: "Compatibilização entre todas as disciplinas, reduzindo conflitos em obra",
  },
  {
    topic: "Gestão de fornecedores",
    precast: "Sob responsabilidade do cliente",
    amg: "Centralizada por uma única engenharia coordenadora",
  },
];

const methodologySteps = [
  "Viabilidade",
  "Estudos",
  "Projetos",
  "Compatibilização",
  "Licenciamento",
  "Planejamento Executivo",
  "Execução",
  "Fiscalização",
  "Comissionamento",
  "Entrega das Chaves",
  "Suporte Pós-Entrega",
];

const segments = [
  "Centros Logísticos",
  "Centros de Distribuição",
  "Transportadoras",
  "Indústrias",
  "Metalúrgicas",
  "Alimentícias",
  "Farmacêuticas",
  "Químicas",
  "Plásticas",
  "Têxteis",
  "Papel e Celulose",
  "Operadores Logísticos",
  "Empresas de Grande Porte",
  "Investidores",
  "Built to Suit (BTS)",
];

const authorityPoints = [
  { icon: Users, title: "Equipe Multidisciplinar", description: "Coordenação de todas as disciplinas de engenharia sob uma única responsabilidade técnica." },
  { icon: Workflow, title: "Projeto + Execução", description: "Planejamento financeiro, cronograma executivo e controle técnico e de qualidade integrados." },
  { icon: ShieldCheck, title: "ART e Documentação", description: "Anotação de Responsabilidade Técnica e documentação final completa, entrega Turn Key." },
];

const processSteps = [
  "Contato Inicial",
  "Estudo de Viabilidade",
  "Visita Técnica",
  "Anteprojeto",
  "Proposta Técnica",
  "Projetos Executivos",
  "Planejamento",
  "Execução",
  "Fiscalização",
  "Entrega Técnica",
  "Entrega das Chaves",
  "Suporte Pós-Entrega",
];

const faqs = [
  {
    question: "O PPCI e os sprinklers do galpão também ficam com a AMG?",
    answer: "Sim. Sprinklers, casa de bombas, hidrantes, alarme, iluminação de emergência e a aprovação no Corpo de Bombeiros fazem parte da mesma obra, com a mesma equipe. O galpão é entregue pronto para operar.",
  },
  {
    question: "Quanto custa um galpão pré-moldado por m²?",
    answer: "Depende do tamanho, do pé-direito, do terreno e do que entra na obra. O preço por m² da estrutura não inclui fundação, piso, instalações, PPCI e licenças, que pesam bastante no total. No estudo de viabilidade, a AMG apresenta uma estimativa do galpão completo, sem surpresas no meio da obra.",
  },
  {
    question: "Qual a diferença entre contratar só a estrutura pré-moldada e contratar a AMG?",
    answer: "Quem contrata só a estrutura recebe pilares, vigas e cobertura montados, e ainda precisa contratar à parte o restante da obra. A AMG assume a responsabilidade técnica pelo empreendimento completo: projeto, licenciamento, terraplenagem, fundações, estrutura, instalações, PPCI e entrega das chaves, definindo tecnicamente a melhor tecnologia construtiva para cada operação.",
  },
  {
    question: "A AMG executa apenas o projeto?",
    answer: "Não. A AMG desenvolve o projeto e coordena a execução completa da obra, incluindo todas as disciplinas e fornecedores envolvidos, até a entrega técnica do empreendimento.",
  },
  {
    question: "Vocês entregam o empreendimento completo?",
    answer: "Sim. A AMG coordena todo o empreendimento: estudo de viabilidade, projetos, licenciamento, terraplenagem, fundações, estrutura, cobertura, instalações, PPCI, urbanização, acabamentos, comissionamento e entrega das chaves.",
  },
  {
    question: "Vocês trabalham em regime Turn Key?",
    answer: "Sim. O regime Turn Key é a forma mais comum de contratação com a AMG: o cliente recebe o empreendimento pronto para operar, com uma única engenharia responsável por todas as etapas.",
  },
  {
    question: "É possível ampliar um galpão existente?",
    answer: "Sim. A AMG desenvolve projetos de ampliação industrial considerando a estrutura existente, a operação em curso e a integração com futuras expansões.",
  },
  {
    question: "Vocês executam projetos financiados?",
    answer: "Sim. A AMG desenvolve a documentação técnica necessária para operações financiadas, incluindo memoriais, cronogramas físico-financeiros e laudos exigidos por instituições financeiras.",
  },
  {
    question: "Vocês desenvolvem projetos Built to Suit (BTS)?",
    answer: "Sim. A AMG desenvolve empreendimentos Built to Suit sob medida para a operação do cliente, desde a viabilidade até a entrega das chaves.",
  },
  {
    question: "Quem é responsável pelos licenciamentos?",
    answer: "A AMG coordena todos os licenciamentos necessários junto aos órgãos competentes, como parte da gestão integrada do empreendimento.",
  },
  {
    question: "A AMG emite ART?",
    answer: "Sim. Como empresa de engenharia registrada no CREA, todas as etapas sob responsabilidade da AMG são acompanhadas de Anotação de Responsabilidade Técnica (ART).",
  },
  {
    question: "É possível adaptar o projeto para futuras expansões?",
    answer: "Sim. Os projetos da AMG consideram expansão modular, reserva de capacidade estrutural e flexibilidade de layout para o crescimento futuro da operação.",
  },
  {
    question: "Vocês trabalham com estruturas metálicas além do pré-moldado?",
    answer: "Sim. A AMG especifica a tecnologia construtiva mais adequada para cada projeto: pré-moldado, estrutura metálica, concreto moldado in loco ou soluções híbridas. A decisão é sempre técnica, nunca comercial.",
  },
  {
    question: "Como funciona o planejamento financeiro da obra?",
    answer: "A AMG desenvolve cronograma físico-financeiro detalhado desde a fase de projeto, com acompanhamento de custos e controle técnico ao longo de toda a execução.",
  },
];

// ---- Page ----

export default function ConstrucaoEAmpliacaoPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-white)]">
      <FloatingWhatsApp href={whatsappHref("Olá! Vim pela página de Construção e Ampliação e quero falar com um engenheiro", "GALPAO")} />
      <StickyCTA />

      {/* 1. Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--slate-900)]">
        <div className="absolute inset-0">
          <Image
            src="/images/lp/construcao-hero.jpg"
            alt="Estrutura metálica de galpão em construção"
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
              <Building2 size={16} className="text-[var(--brand-primary)]" />
              <span className="text-[var(--brand-primary)] font-medium text-sm">
                Engenharia Consultiva para Empreendimentos Industriais
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            >
              Seu galpão pré-moldado,{" "}
              <span className="text-[var(--brand-primary)]">entregue pronto</span>{" "}
              para operar.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg sm:text-xl text-white/70 mb-4 max-w-3xl mx-auto"
            >
              Estrutura, fundação, piso, cobertura, instalações, PPCI e licenças
              em um só contrato. A AMG entrega galpões industriais, centros
              logísticos e ampliações em regime Turn Key, da viabilidade à
              entrega das chaves.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-sm text-white/50 mb-10 max-w-xl mx-auto"
            >
              Atendimento exclusivamente B2B — indústrias, operadores logísticos
              e investidores.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-col items-center gap-4 mb-12"
            >
              <motion.a
                href={waLink("Quero solicitar um Estudo de Viabilidade")}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-[var(--brand-primary)] text-[var(--slate-900)] px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-[var(--brand-primary)]/25"
              >
                <ArrowRight size={20} />
                Solicitar Estudo de Viabilidade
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
                "Turn Key",
                "Projeto + Execução",
                "Gestão Completa",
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
        <SectionBg src="plantas.jpg" tone="light" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={X}>O Que Ninguém Conta</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-4xl mx-auto leading-tight">
              A estrutura pré-moldada é o começo. Para o galpão funcionar, falta
              muito mais.
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-6 text-lg">
              É comum achar que, contratada a estrutura, a obra está resolvida.
              Na prática, ainda faltam várias etapas para o galpão entrar em
              operação. Com a AMG, todas elas já fazem parte da entrega.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 border border-slate-200"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                Disciplinas fora do escopo da estrutura
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {fragmentedDisciplines.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-brand-primary shrink-0 mt-0.5"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-red-500/5 rounded-3xl p-8 border border-red-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
                  <X size={24} className="text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Quando essas etapas são contratadas separadamente
                </h3>
              </div>
              <ul className="space-y-4">
                {fragmentedConsequences.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center shrink-0 mt-0.5">
                      <X size={14} className="text-red-500" />
                    </div>
                    <span className="text-slate-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Diagnóstico rápido */}
      <QuickDiagnosis
        refCode="GALPAO"
        title="Em que fase está o seu empreendimento?"
        subtitle="Responda 2 perguntas e receba a orientação de um engenheiro da AMG pelo WhatsApp."
        intro="Olá! Fiz o diagnóstico rápido na página de Construção e Ampliação."
        questions={[
            { label: "Fase do projeto", options: ["Tenho o terreno, ainda sem projeto", "Tenho projeto, preciso executar", "Quero ampliar um galpão existente", "Estou avaliando a viabilidade"] },
            { label: "Área aproximada", options: ["Até 1.000 m²", "1.000 a 5.000 m²", "5.000 a 20.000 m²", "Acima de 20.000 m²"] }
        ]}
      />

      {/* 3. A AMG resolve todo o empreendimento */}
      <section className="overflow-hidden relative py-24 bg-slate-900">
        <SectionBg src="vigas-aco.jpg" tone="dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={ShieldCheck}>Engenharia Coordenadora</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Muito além da estrutura. Entregamos um empreendimento pronto para
              operar.
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">
              A AMG atua como responsável técnico central da obra, coordenando
              cada disciplina necessária até a entrega das chaves.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {fullScopeSteps.map((step, index) => (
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
              O cliente possui apenas uma engenharia coordenando todo o
              empreendimento — do estudo de viabilidade à entrega das chaves.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-10"
          >
            <motion.a
              href={waLink("Quero conhecer a solução completa da AMG")}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-brand-primary text-slate-900 px-8 py-4 rounded-xl font-bold text-lg"
            >
              <ArrowRight size={20} />
              Solicitar Estudo de Viabilidade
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
            <SectionTag icon={Layers}>Soluções sob Medida</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Escolha a solução ideal para sua expansão
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Plano Business */}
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
                  Plano Business
                </h3>
              </div>
              <p className="text-sm text-slate-500 mb-2">Ideal para</p>
              <p className="text-slate-700 text-sm mb-6">
                Centros de Distribuição, Depósitos, Empresas Comerciais,
                Transportadoras e Operações Logísticas
              </p>
              <p className="text-sm text-slate-500 mb-3">Pode contemplar</p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Projeto",
                  "Licenciamento",
                  "Estrutura",
                  "Piso Industrial",
                  "Cobertura",
                  "Instalações Básicas",
                  "Entrega Turn Key",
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
                  <strong className="text-slate-900">Objetivo:</strong> Implantar
                  rapidamente uma nova operação logística.
                </p>
                <motion.a
                  href={waLink("Quero solicitar um estudo sobre o Plano Business")}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full text-center py-3 px-4 bg-blue-600 text-white rounded-xl font-semibold text-sm"
                >
                  Solicitar Estudo
                </motion.a>
              </div>
            </motion.div>

            {/* Plano Industrial */}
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
                  <Factory size={24} className="text-brand-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Plano Industrial
                </h3>
              </div>
              <p className="text-sm text-slate-500 mb-2">Ideal para</p>
              <p className="text-slate-700 text-sm mb-6">
                Indústrias, Expansões Fabris, Novas Linhas, Centros de Produção e
                Galpões Industriais
              </p>
              <p className="text-sm text-slate-500 mb-3">
                Além dos itens do Plano Business
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "Layout Industrial",
                  "Bases para Equipamentos",
                  "Utilidades",
                  "Escritórios",
                  "Áreas Técnicas",
                  "Infraestrutura Completa",
                  "Gestão Integrada",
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
                  <strong className="text-slate-900">Objetivo:</strong> Preparar
                  a infraestrutura para suportar o crescimento da operação.
                </p>
                <motion.a
                  href={waLink("Quero solicitar um estudo sobre o Plano Industrial")}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full text-center py-3 px-4 bg-brand-primary text-slate-900 rounded-xl font-bold text-sm"
                >
                  Solicitar Estudo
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
                  <ShieldCheck size={24} className="text-slate-900" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Plano Engenharia Especializada
                </h3>
              </div>
              <p className="text-sm text-slate-500 mb-2">Ideal para</p>
              <p className="text-slate-700 text-sm mb-6">
                Cold Chain, Farmacêuticas, Químicas, Alimentícias e Operações
                Especiais
              </p>
              <p className="text-sm text-slate-500 mb-3">Pode contemplar</p>
              <ul className="space-y-2 mb-6 flex-1">
                {[
                  "PPCI",
                  "GLP",
                  "Caldeiras",
                  "ETE",
                  "ETA",
                  "Utilidades Especiais",
                  "Ambientes Controlados",
                  "Requisitos Específicos",
                  "Coordenação Multidisciplinar",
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
                  href={waLink("Quero falar com um engenheiro sobre Engenharia Especializada")}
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
            apenas como referência. Cada empreendimento é desenvolvido de forma
            personalizada conforme as necessidades operacionais, técnicas e
            estratégicas do cliente.
          </motion.p>
        </div>
      </section>

      {/* Faixa de imagem */}
      <ImageBand
        src="soldador-viga.jpg"
        alt="Soldador trabalhando em viga de estrutura metálica"
        eyebrow="Turn Key"
        title="Do terreno à entrega das chaves, com uma só equipe responsável."
        text="Projeto, aprovação, execução e gestão integrados para o seu galpão ficar pronto no prazo e no orçamento."
        ctaLabel="Solicitar estudo de viabilidade"
        ctaHref={waLink("Quero solicitar um estudo de viabilidade")}
      />

      {/* 5. O que entregamos além da estrutura */}
      <section className="overflow-hidden relative py-24 bg-slate-50">
        <SectionBg src="galpao-vazio.jpg" tone="light" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Boxes}>Escopo Completo</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              O que entregamos além da estrutura
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {deliverableCards.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.02 }}
                className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-brand-primary/30 hover:shadow-lg transition-all text-center"
              >
                <span className="text-slate-800 font-medium text-sm">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Engenharia para crescer */}
      <section className="overflow-hidden relative py-24 bg-white">
        <SectionBg src="estrutura-cobertura.jpg" tone="light" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={TrendingUp}>Visão de Longo Prazo</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto leading-tight">
              Projetamos pensando na próxima expansão da sua empresa.
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-6 text-lg">
              A AMG projeta empreendimentos preparados para crescer, evitando que
              a próxima expansão exija refazer o que já foi construído.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {growthPoints.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-brand-primary/30 transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-primary/15 flex items-center justify-center mb-6">
                  <point.icon size={28} className="text-brand-primary" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {point.title}
                </h3>
                <p className="text-slate-600 text-sm">{point.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. AMG vs fabricante de pré-moldados */}
      <section className="overflow-hidden relative py-24 bg-slate-900">
        <SectionBg src="estrutura-metalica.jpg" tone="dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={GitCompare}>Só a Estrutura x Galpão Pronto</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Contrate uma vez. Receba o galpão inteiro.
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto mt-6 text-lg">
              Contratar só a estrutura resolve uma parte da obra. Com a AMG, a
              estrutura vem junto com todo o resto, e a tecnologia (pré-moldado,
              estrutura metálica, concreto moldado ou solução híbrida) é escolhida
              pelo que funciona melhor para a sua operação.
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <div className="min-w-[640px] bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-3 bg-white/5 border-b border-white/10">
                <div className="p-5 text-white/50 text-sm font-medium">
                  Critério
                </div>
                <div className="p-5 text-white/70 text-sm font-medium">
                  Contratar só a estrutura
                </div>
                <div className="p-5 text-brand-primary text-sm font-bold">
                  Contratar a AMG
                </div>
              </div>
              {comparisonRows.map((row, index) => (
                <motion.div
                  key={row.topic}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="grid grid-cols-3 border-b border-white/5 last:border-0"
                >
                  <div className="p-5 text-white font-medium text-sm">
                    {row.topic}
                  </div>
                  <div className="p-5 text-white/50 text-sm">{row.precast}</div>
                  <div className="p-5 text-white/90 text-sm">{row.amg}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Metodologia */}
      <section className="overflow-hidden relative py-24 bg-white">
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
              href={waLink("Quero entender a metodologia da AMG para meu empreendimento")}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg"
            >
              <ArrowRight size={20} />
              Solicitar Estudo de Viabilidade
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* 9. Segmentos Atendidos */}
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
              {src: "centro-logistico.jpg", alt: "Corredor de centro logístico com estantes altas", label: "Centros logísticos"},
              {src: "industria.jpg", alt: "Linha de produção em indústria", label: "Indústrias"},
              {src: "transportadora.jpg", alt: "Pátio de transportadora com caminhões", label: "Transportadoras"},
              {src: "empilhadeira.jpg", alt: "Empilhadeira em centro de distribuição", label: "Centros de distribuição"}
            ]}
          />

          <div className="flex flex-wrap justify-center gap-3">
            {segments.map((segment, index) => (
              <motion.span
                key={segment}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                className="px-5 py-3 rounded-full bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:border-brand-primary/40 transition-all"
              >
                {segment}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Faixa de imagem */}
      <ImageBand
        src="engenheiro-projeto.jpg"
        alt="Engenheiro revisando projeto no canteiro de obras"
        position="center 30%"
        eyebrow="Engenharia consultiva"
        title="Seu galpão começa no projeto certo."
        text="Antes do primeiro pilar, analisamos terreno, normas, fluxo logístico e expansão futura."
        ctaLabel="Conversar sobre meu projeto"
        ctaHref={waLink("Quero conversar sobre o projeto do meu galpão")}
      />

      {/* 10. Autoridade Técnica */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={Award}>Autoridade Técnica</SectionTag>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Engenharia completa para empreendimentos industriais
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
            {[
              "Planejamento Financeiro",
              "Cronograma Executivo",
              "Controle Técnico",
              "Controle de Qualidade",
              "ART",
              "Documentação Final",
              "Entrega Turn Key",
              "Atendimento exclusivamente B2B",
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
      <section className="overflow-hidden relative py-24 bg-slate-50">
        <SectionBg src="centro-logistico.jpg" tone="light" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <SectionTag icon={RouteIcon}>Do Primeiro Contato à Entrega</SectionTag>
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
                className="flex items-center gap-4 bg-white rounded-xl p-5 border border-slate-200"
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

      <Commitments ctaHref={whatsappHref("Quero conversar sobre o meu empreendimento", "GALPAO")} ctaLabel="Conversar sobre o meu projeto" />

      {/* 12. FAQ */}
      <section className="overflow-hidden py-24 bg-slate-900 relative">
        <SectionBg src="estrutura-cobertura.jpg" tone="dark" />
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
              href={waLink("Tenho uma dúvida sobre meu empreendimento")}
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
        refCode="GALPAO"
        assunto="Construção e ampliação"
        title="Vamos avaliar a viabilidade do seu empreendimento?"
        text="Deixe seus dados e um engenheiro da AMG entra em contato para entender o seu projeto."
        bullets={["Análise de terreno, normas e expansão futura", "Uma só engenharia do projeto à entrega das chaves", "Proposta com escopo, prazo e preço por escrito"]}
      />

      {/* 13. CTA Final */}
      <section className="py-24 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-primary)]/80 relative overflow-hidden">
        <SectionBg src="vigas-aco.jpg" tone="brand" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-4">
              Seu próximo empreendimento merece uma engenharia que assuma a
              responsabilidade pelo resultado.
            </h2>
            <p className="text-[var(--slate-900)]/70 text-lg mb-8 max-w-2xl mx-auto">
              Construir um galpão industrial vai muito além da montagem da
              estrutura. É integrar projetos, disciplinas, fornecedores,
              cronograma, orçamento e execução para entregar uma operação pronta
              para produzir. Com a AMG, sua empresa conta com uma única
              engenharia coordenando todo o processo, reduzindo riscos, evitando
              retrabalhos e garantindo previsibilidade do primeiro estudo de
              viabilidade até a entrega das chaves.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href={waLink("Quero solicitar um Estudo de Viabilidade")}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-[var(--slate-900)] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl"
              >
                <MessageCircle size={20} />
                Solicitar Estudo de Viabilidade
              </motion.a>
            </div>
            <div className="mt-5">
              <CtaReassurance dark={false} />
            </div>
            <p className="text-[var(--slate-900)]/60 text-sm mt-6 flex items-center justify-center gap-2">
              <MapPin size={14} />
              AMG Soluções em Engenharia | Construção Industrial Turn Key |
              Santa Catarina
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
