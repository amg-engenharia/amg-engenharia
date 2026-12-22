"use client";

import Image from "next/image";
import { SectionBg, ImageBand, PhotoMosaic } from "@/app/components/lp/Visuals";
import { LeadFormSection } from "@/app/components/lp/LeadForm";
import { ClientLogos } from "@/app/components/lp/ClientLogos";
import { submitLead } from "@/app/lib/leads";
import { TrustBar, QuickDiagnosis, Commitments, FloatingWhatsApp, CtaReassurance, whatsappHref } from "@/app/components/lp/Conversion";
import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ChevronDown,
  CheckCircle2,
  MessageCircle,
  HelpCircle,
  TrendingUp,
  Clock,
  Shield,
  Phone,
  Calendar,
  Sparkles,
  AlertCircle,
  X,
  Wrench,
  Settings,
  Building2,
  FileCheck,
  HardHat,
  Flame,
  Maximize2,
  Layers,
  ClipboardCheck,
} from "lucide-react";
import Footer from "../../components/Footer";

// Números animados
function AnimatedNumber({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

// Sticky Bar de Conversão
function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };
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
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-white/80 text-sm">
                <Sparkles size={16} className="text-[var(--brand-primary)]" />
                <span>Diagnóstico técnico gratuito da sua planta</span>
              </div>
            </div>
            <motion.a
              href="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20solicitar%20meu%20diagnóstico%20gratuito%20(ref.%20INFRA)"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 bg-[var(--brand-primary)] text-[var(--slate-900)] px-4 py-2 rounded-lg font-semibold text-sm"
            >
              <Phone size={16} />
              <span className="hidden sm:inline">Falar Agora</span>
              <span className="sm:hidden">WhatsApp</span>
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Popup de saída
function ExitPopup({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-md w-full bg-[var(--slate-900)] rounded-3xl p-8 border border-[var(--brand-primary)]/30 shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center">
          <div className="w-16 h-16 bg-[var(--brand-primary)]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <GiftIcon />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">
            Espere! Não saia ainda
          </h3>
          <p className="text-white/70 mb-6">
            Receba um{" "}
            <strong className="text-[var(--brand-primary)]">
              diagnóstico gratuito
            </strong>{" "}
            da sua infraestrutura +
            <strong className="text-[var(--brand-primary)]">
              {" "}
              10% de desconto
            </strong>{" "}
            no primeiro projeto
          </p>
          <motion.a
            href="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20receber%20meu%20diagnóstico%20gratuito%20e%20desconto%20(ref.%20INFRA)"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-2 w-full bg-[var(--brand-primary)] text-[var(--slate-900)] px-6 py-4 rounded-xl font-bold"
          >
            <MessageCircle size={20} />
            Pegar Minha Oferta
          </motion.a>
          <p className="text-white/40 text-xs mt-4">
            Válido apenas para novos clientes. Oferta por tempo limitado.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function GiftIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[var(--brand-primary)]"
    >
      <polyline points="20 12 20 22 4 22 4 12" />
      <rect x="2" y="7" width="20" height="5" />
      <line x1="12" y1="22" x2="12" y2="7" />
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  );
}

function RocketIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}

const transformations = [
  {
    stat: "-40%",
    label: "Custos operacionais",
    description:
      "Com planejamento adequado, sua unidade fabril opera com eficiência máxima",
  },
  {
    stat: "+35%",
    label: "Produtividade da planta",
    description:
      "Layout otimizado elimina gargalos e acelera o fluxo produtivo",
  },
  {
    stat: "100%",
    label: "Conformidade",
    description: "Todas as normas regulamentadoras atendidas sem complicação",
  },
  {
    stat: "Zero",
    label: "Surpresas",
    description: "Planejamento preventivo que elimina imprevistos operacionais",
  },
];

const faqs = [
  {
    question: "Quais tipos de serviços de infraestrutura a AMG realiza?",
    answer:
      "Nossa expertise abrange todo o ecossistema industrial: reformas e ampliações estruturais, adequação de layouts fabris, recuperação de pisos de alta resistência, sistemas de linha de vida (NR-35), inspeção de vasos de pressão (NR-13), redes de utilidades (ar comprimido/gás) e adequações de PPCI. Atendemos galpões, indústrias, transportadoras e comércios de grande porte. Se o seu desafio envolve engenharia de infraestrutura, nós temos a solução.",
  },
  {
    question: "A AMG atende reformas residenciais ou prediais comuns?",
    answer:
      "Não. Nosso foco é estritamente industrial, comercial de grande porte e logístico. Somos especialistas nas exigências e normas de segurança (NRs) que esses ambientes exigem. Por sermos focados em continuidade operacional e ambientes de alta complexidade, não realizamos serviços em residências ou condomínios residenciais.",
  },
  {
    question: "Vocês trabalham com o estabelecimento em operação?",
    answer:
      "Sim. Nossa metodologia de planejamento permite trabalhar em paralelo à sua produção, garantindo segurança para seus colaboradores e zero interrupção no fluxo de carga. Realizamos isolamento de poeira e ruído, respeitando seus turnos de trabalho.",
  },
  {
    question: "O serviço inclui a emissão de ART?",
    answer:
      "Sim. Como empresa de engenharia registrada no CREA, todas as nossas intervenções são acompanhadas da Anotação de Responsabilidade Técnica (ART), garantindo sua proteção jurídica e a segurança necessária para auditorias.",
  },
  {
    question: "Qual a área de atendimento da AMG?",
    answer:
      "Atuamos predominantemente na região Sul (SC, PR, RS) com capacidade de mobilização nacional para projetos de grande porte. Nossa equipe técnica está preparada para deslocamentos estratégicos conforme a complexidade da obra.",
  },
  {
    question: "Qual o prazo de mobilização para início das obras?",
    answer:
      "Após aprovação da proposta e emissão da ART, nossa equipe está mobilizada em até 7 dias úteis. Para emergências e adequações urgentes, temos protocolos acelerados de ativação de equipe.",
  },
  {
    question: "Vocês executam trabalhos em altura e espaço confinado?",
    answer:
      "Sim, nossas equipes são certificadas para trabalhos em altura (NR-35) e operações em espaços confinados (NR-33), com todos os equipamentos de segurança certificados e equipes treinadas em SIPAT.",
  },
];

const authorityPoints = [
  {
    icon: Shield,
    title: "Segurança Jurídica",
    description:
      "Todas as obras com ART emitida e laudos técnicos. Sua empresa protegida em auditorias e vistorias.",
  },
  {
    icon: Clock,
    title: "Mínimo Impacto Operacional",
    description:
      "Planejamento por etapas com isolamento de poeira e ruído. Sua produção não para enquanto evoluímos sua estrutura.",
  },
  {
    icon: FileCheck,
    title: "Gestão Descomplicada",
    description:
      "Dossiê técnico completo entregue ao final: relatórios fotográficos, memoriais descritivos e toda documentação de ativos.",
  },
];

export default function InfraestruturaIndustrialPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  // Detectar intenção de saída
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 10 && !showExitPopup) {
        setShowExitPopup(true);
      }
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [showExitPopup]);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const ok = await submitLead({
      nome: formData.name,
      email: formData.email,
      telefone: formData.phone,
      empresa: formData.company,
      assunto: "Diagnóstico de infraestrutura (formulário do topo)",
      ref: "INFRA",
    });
    setIsSubmitting(false);
    if (ok) {
      setShowSuccess(true);
    } else {
      setSubmitError(true);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-white)]">
      <FloatingWhatsApp href={whatsappHref("Olá! Vim pela página de Infraestrutura e quero falar com um engenheiro", "INFRA")} />
      <StickyCTA />

      {/* Exit Popup */}
      <AnimatePresence>
        {showExitPopup && <ExitPopup onClose={() => setShowExitPopup(false)} />}
      </AnimatePresence>

      {/* Hero Section - Imersivo com Glassmorphism */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--slate-900)]">
        {/* Background animado */}
        <div className="absolute inset-0">
          <Image
            src="/images/lp/infra-hero.jpg"
            alt="Galpão industrial em obra de ampliação com mezanino metálico"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--slate-900)]/90 via-[var(--slate-900)]/70 to-[var(--slate-900)]/85" />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--brand-primary)]/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--brand-primary)]/10 rounded-full blur-3xl"
          />
        </div>

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 w-full"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Coluna esquerda - Copy */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--brand-primary)]/10 border border-[var(--brand-primary)]/20 mb-6"
                >
                  <Sparkles size={16} className="text-[var(--brand-primary)]" />
                  <span className="text-[var(--brand-primary)] font-medium text-sm">
                    Diagnóstico Técnico Gratuito
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                >
                  Engenharia de Infraestrutura Industrial:{" "}
                  <span className="text-[var(--brand-primary)]">
                    Evolua seu espaço
                  </span>{" "}
                  sem interromper sua produtividade
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-lg sm:text-xl text-white/70 mb-4 max-w-xl"
                >
                  Soluções completas em reformas, ampliações e adequações
                  normativas para indústrias, armazéns e logística. Engenharia
                  consultiva com
                  <strong className="text-[var(--brand-primary)]">
                    {" "}
                    Inteligência Operacional Integrada
                  </strong>
                  .
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25 }}
                  className="text-sm text-white/50 mb-8 max-w-xl"
                >
                  ⚠️ Atendimento exclusivo B2B. Não realizamos serviços
                  residenciais.
                </motion.p>

                {/* Social Proof */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  className="flex items-center gap-4 mb-8"
                >
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-primary)]/60 border-2 border-[var(--slate-900)] flex items-center justify-center text-[var(--slate-900)] font-bold text-sm"
                      >
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <div className="text-white/80 text-sm">
                    <span className="font-semibold text-white">+150</span>{" "}
                    empresas atendidas
                    <br />
                    <span className="text-[var(--brand-primary)]">
                      ★★★★★
                    </span>{" "}
                    4.9/5 avaliação
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                  className="flex flex-wrap gap-4"
                >
                  <motion.a
                    href="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20solicitar%20Diagnóstico%20de%20Infraestrutura%20(ref.%20INFRA)"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 bg-[var(--brand-primary)] text-[var(--slate-900)] px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-[var(--brand-primary)]/25"
                  >
                    <RocketIcon />
                    SOLICITAR DIAGNÓSTICO DE INFRAESTRUTURA
                  </motion.a>
                  <div className="mt-4 [&>p]:justify-start">
                    <CtaReassurance />
                  </div>
                </motion.div>
              </div>

              {/* Coluna direita - Formulário */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="hidden lg:block"
              >
                <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                  {!showSuccess ? (
                    <>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Solicite sua Avaliação Técnica
                      </h3>
                      <p className="text-white/60 mb-6">
                        Preencha seus dados e receba em até 24h um diagnóstico
                        personalizado da sua planta industrial
                      </p>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                          type="text"
                          placeholder="Nome completo"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[var(--brand-primary)]"
                        />
                        <input
                          type="email"
                          placeholder="E-mail corporativo"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[var(--brand-primary)]"
                        />
                        <input
                          type="tel"
                          placeholder="WhatsApp"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[var(--brand-primary)]"
                        />
                        <input
                          type="text"
                          placeholder="Nome da empresa"
                          required
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              company: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-[var(--brand-primary)]"
                        />
                        <motion.button
                          type="submit"
                          disabled={isSubmitting}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full bg-[var(--brand-primary)] text-[var(--slate-900)] py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-70"
                        >
                          {isSubmitting ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{
                                duration: 1,
                                repeat: Infinity,
                                ease: "linear",
                              }}
                              className="w-5 h-5 border-2 border-[var(--slate-900)] border-t-transparent rounded-full"
                            />
                          ) : (
                            <>
                              <Calendar size={20} />
                              Agendar Diagnóstico Gratuito
                            </>
                          )}
                        </motion.button>
                      </form>
                      {submitError && (
                        <p className="text-red-300 text-sm text-center mt-4">
                          Não conseguimos enviar agora. Fale com a gente pelo
                          WhatsApp no botão verde.
                        </p>
                      )}
                      <p className="text-white/40 text-xs text-center mt-4">
                        🔒 Seus dados estão seguros. Sem spam.
                      </p>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 size={40} className="text-green-500" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Solicitação Enviada!
                      </h3>
                      <p className="text-white/70 mb-6">
                        Um engenheiro da AMG vai falar com você em até 1 dia útil.
                      </p>
                      <motion.a
                        href="https://api.whatsapp.com/send?phone=554799700333&text=Olá!%20Vim%20pela%20página%20de%20Infraestrutura%20(ref.%20INFRA)"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-semibold"
                      >
                        <MessageCircle size={20} />
                        Falar pelo WhatsApp
                      </motion.a>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="overflow-hidden relative py-12 bg-[var(--slate-900)] border-y border-white/10">
        <SectionBg src="armazem-equipe.jpg" tone="dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 150, suffix: "+", label: "Projetos Entregues" },
              { value: 98, suffix: "%", label: "Clientes Satisfeitos" },
              { value: 22, suffix: "%", label: "Economia Média" },
              { value: 15, suffix: "+", label: "Anos de Experiência" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-bold text-[var(--brand-primary)] mb-1">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ClientLogos />

      {/* Seção de Dores - O Caos vs. A Tranquilidade */}
      <section className="overflow-hidden relative py-24 bg-slate-900">
        <SectionBg src="valvulas.jpg" tone="dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-medium text-sm mb-4">
              <AlertCircle size={16} />O Problema que Resolvemos
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-4xl mx-auto leading-tight">
              Obras que param sua operação custam caro.
              <br />
              <span className="text-brand-primary">
                Obras amadoras custam uma fortuna.
              </span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* O Caos - Problemas */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-red-500/10 rounded-3xl p-8 border border-red-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                  <Flame size={24} className="text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-red-400">O Caos</h3>
              </div>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <X size={14} className="text-red-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Risco à Produção
                    </h4>
                    <p className="text-slate-400 text-sm">
                      O medo de que uma reforma de piso ou telhado interrompa o
                      fluxo da sua expedição ou linha fabril.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <X size={14} className="text-red-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Insegurança Técnica
                    </h4>
                    <p className="text-slate-400 text-sm">
                      A frustração com fornecedores que não dominam as NRs (10,
                      13, 18, 35) e não emitem ART.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <X size={14} className="text-red-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Gestão de Riscos
                    </h4>
                    <p className="text-slate-400 text-sm">
                      O pavor de um acidente de trabalho por falta de
                      dispositivos de segurança certificados.
                    </p>
                  </div>
                </li>
              </ul>
            </motion.div>

            {/* A Tranquilidade - Soluções */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-green-500/10 rounded-3xl p-8 border border-green-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <Shield size={24} className="text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-green-400">
                  A Tranquilidade
                </h3>
              </div>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 size={14} className="text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Continuidade Garantida
                    </h4>
                    <p className="text-slate-400 text-sm">
                      Planejamento por etapas com isolamento de poeira e ruído.
                      Sua operação não para.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 size={14} className="text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Rastreabilidade Técnica
                    </h4>
                    <p className="text-slate-400 text-sm">
                      Dossiê completo com relatórios fotográficos, laudos de
                      conformidade e ART emitida.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 size={14} className="text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Segurança Jurídica
                    </h4>
                    <p className="text-slate-400 text-sm">
                      Todas as NRs atendidas: NR-10, NR-13, NR-18, NR-35.
                      Proteção total para seu negócio.
                    </p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Diagnóstico rápido */}
      <QuickDiagnosis
        refCode="INFRA"
        title="Qual é o desafio da sua planta hoje?"
        subtitle="Responda 2 perguntas e um engenheiro da AMG já recebe o seu contexto pelo WhatsApp."
        intro="Olá! Fiz o diagnóstico rápido na página de Infraestrutura."
        questions={[
            { label: "Preciso de", options: ["Ampliação ou mezanino", "Reforma de piso ou cobertura", "Adequação a NRs (NR-13, NR-35)", "Manutenção preventiva", "Ainda não sei, quero orientação"] },
            { label: "Tipo de operação", options: ["Indústria", "Centro logístico ou armazém", "Transportadora", "Comércio de grande porte"] }
        ]}
      />

      {/* Ecossistema de Serviços - Os 4 Pilares */}
      <section className="overflow-hidden relative py-24 bg-slate-800">
        <SectionBg src="fabrica-interior.jpg" tone="dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-medium text-sm mb-4">
              <Settings size={16} />
              Ecossistema de Serviços
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Soluções completas para seu ativo industrial
            </h2>
          </motion.div>

          <PhotoMosaic
            className="mb-12"
            items={[
              {src: "reforco-pilar.jpg", alt: "Reforço estrutural de pilar em galpão industrial", label: "Adaptação e evolução"},
              {src: "medicao-tecnica.jpg", alt: "Técnico fazendo medição em equipamento industrial", label: "Manutenção e recuperação"},
              {src: "trabalho-altura.jpg", alt: "Trabalhador com cinto e capacete em trabalho em altura", label: "Segurança e utilidades"},
              {src: "painel-eletrico.jpg", alt: "Painel elétrico industrial organizado", label: "Adequação normativa"}
            ]}
          />

          <div className="grid md:grid-cols-2 gap-6">
            {/* Pilar 1: Adaptação e Evolução */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-900 rounded-2xl p-8 border border-slate-700 hover:border-brand-primary/30 transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-brand-primary/20 flex items-center justify-center mb-6 group-hover:bg-brand-primary/30 transition-colors">
                <Maximize2 size={28} className="text-brand-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                1. Adaptação e Evolução
              </h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Alterações de layout fabril e linhas de produção
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Novos mezaninos metálicos (cálculo de Carga Máxima)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Ampliações de galpões e estruturas existentes
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Montagem de infraestrutura para novas plantas
                </li>
              </ul>
            </motion.div>

            {/* Pilar 2: Manutenção e Recuperação */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-900 rounded-2xl p-8 border border-slate-700 hover:border-brand-primary/30 transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-brand-primary/20 flex items-center justify-center mb-6 group-hover:bg-brand-primary/30 transition-colors">
                <Wrench size={28} className="text-brand-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                2. Manutenção e Recuperação
              </h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Estanqueidade e vedação de coberturas industriais
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Recuperação de pisos industriais de alta resistência
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Proteção anticorrosiva de fachadas metálicas
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Impermeabilização e tratamento de trincas
                </li>
              </ul>
            </motion.div>

            {/* Pilar 3: Sistemas de Segurança e Utilidades */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-slate-900 rounded-2xl p-8 border border-slate-700 hover:border-brand-primary/30 transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-brand-primary/20 flex items-center justify-center mb-6 group-hover:bg-brand-primary/30 transition-colors">
                <HardHat size={28} className="text-brand-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                3. Sistemas de Segurança e Utilidades
              </h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Instalação e certificação de Linhas de Vida (NR-35)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Inspeção de Vasos de Pressão e Caldeiras (NR-13)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Redes de ar comprimido, gás e utilidades industriais
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Dispositivos de proteção coletiva e individual
                </li>
              </ul>
            </motion.div>

            {/* Pilar 4: Adequação Normativa */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-slate-900 rounded-2xl p-8 border border-slate-700 hover:border-brand-primary/30 transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-brand-primary/20 flex items-center justify-center mb-6 group-hover:bg-brand-primary/30 transition-colors">
                <FileCheck size={28} className="text-brand-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                4. Adequação Normativa
              </h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Reformas para atendimento CBMSC (PPCI)
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Adequação a normas sanitárias e de vigilância
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Acessibilidade e sinalização de emergência
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Emissão de ART e laudos técnicos obrigatórios
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tabela de Planos Estratégicos */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-medium text-sm mb-4">
              <Layers size={16} />
              Soluções sob Medida
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Planos para o ciclo de vida do seu ativo
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Estratégias específicas para cada fase da sua operação industrial
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Plano Care */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-50 rounded-3xl p-8 border-2 border-slate-200 hover:border-brand-primary/30 transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <ClipboardCheck size={24} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Plano Care
                  </h3>
                  <p className="text-sm text-slate-500">Manutenção & Ativos</p>
                </div>
              </div>
              <p className="text-slate-600 text-sm mb-6">
                Ideal para:{" "}
                <strong className="text-slate-900">
                  Logística e Transportadoras
                </strong>
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  Telhados e estanqueidade
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  Pisos de alta resistência
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  Pintura e proteção anticorrosiva
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  Manutenções preventivas programadas
                </li>
              </ul>
              <div className="pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-500 mb-4">
                  <strong className="text-slate-900">Diferencial:</strong>{" "}
                  Preservação Patrimonial
                </p>
                <motion.a
                  href="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20conhecer%20o%20Plano%20Care%20(ref.%20INFRA)"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full text-center py-3 px-4 bg-blue-600 text-white rounded-xl font-semibold text-sm"
                >
                  Consultar Plano Care
                </motion.a>
              </div>
            </motion.div>

            {/* Plano Evolution */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 rounded-3xl p-8 border-2 border-brand-primary/30 shadow-xl relative"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-brand-primary text-slate-900 px-4 py-1 rounded-full text-xs font-bold">
                  MAIS POPULAR
                </span>
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-primary/20 flex items-center justify-center">
                  <TrendingUp size={24} className="text-brand-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Plano Evolution
                  </h3>
                  <p className="text-sm text-slate-500">Layout & Expansão</p>
                </div>
              </div>
              <p className="text-slate-600 text-sm mb-6">
                Ideal para:{" "}
                <strong className="text-slate-900">
                  Indústrias em Crescimento
                </strong>
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Mezaninos e novas linhas de produção
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Ampliações de galpões
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Otimização de layout fabril
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-brand-primary shrink-0 mt-0.5"
                  />
                  Cálculo estrutural e Carga Máxima
                </li>
              </ul>
              <div className="pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-500 mb-4">
                  <strong className="text-slate-900">Diferencial:</strong> Ganho
                  de Produtividade
                </p>
                <motion.a
                  href="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20conhecer%20o%20Plano%20Evolution%20(ref.%20INFRA)"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full text-center py-3 px-4 bg-brand-primary text-slate-900 rounded-xl font-bold text-sm"
                >
                  Consultar Plano Evolution
                </motion.a>
              </div>
            </motion.div>

            {/* Plano Compliance */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-slate-50 rounded-3xl p-8 border-2 border-slate-200 hover:border-red-500/30 transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                  <Shield size={24} className="text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Plano Compliance
                  </h3>
                  <p className="text-sm text-slate-500">Segurança & Normas</p>
                </div>
              </div>
              <p className="text-slate-600 text-sm mb-6">
                Ideal para:{" "}
                <strong className="text-slate-900">Áreas de EHS e Risco</strong>
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-red-600 shrink-0 mt-0.5"
                  />
                  Linha de Vida e NR-35
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-red-600 shrink-0 mt-0.5"
                  />
                  NR-13 (Vasos de Pressão)
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-red-600 shrink-0 mt-0.5"
                  />
                  PPCI e CBMSC
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2
                    size={16}
                    className="text-red-600 shrink-0 mt-0.5"
                  />
                  Laudos técnicos e ART
                </li>
              </ul>
              <div className="pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-500 mb-4">
                  <strong className="text-slate-900">Diferencial:</strong>{" "}
                  Proteção Jurídica (ART)
                </p>
                <motion.a
                  href="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20solicitar%20Inspeção%20Técnica%20NR-13%20ou%20NR-35%20(ref.%20INFRA)"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block w-full text-center py-3 px-4 bg-red-600 text-white rounded-xl font-semibold text-sm"
                >
                  Solicitar Inspeção Técnica
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Faixa de imagem */}
      <ImageBand
        src="engenheiros-obra.jpg"
        alt="Engenheiros orientando equipe em obra industrial"
        eyebrow="Engenharia com a fábrica funcionando"
        title="Sua operação não para enquanto a gente trabalha."
        text="Planejamos cada etapa da obra em torno dos seus turnos, para ampliar, reformar e adequar sem interromper a produção."
        ctaLabel="Falar com um engenheiro"
        ctaHref="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20falar%20com%20um%20engenheiro%20sobre%20minha%20planta%20%28ref.%20INFRA%29"
      />

      {/* Transformações - Resultados Estratégicos */}
      <section className="overflow-hidden relative py-24 bg-slate-50">
        <SectionBg src="armazem-equipe.jpg" tone="light" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-medium text-sm mb-4">
              <TrendingUp size={16} />
              Resultados Mensuráveis
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Como transformamos unidades fabris
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Resultados reais de empresários que investiram na modernização de
              suas instalações produtivas
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {transformations.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-slate-50 rounded-3xl p-8 border border-slate-200 hover:shadow-xl hover:border-brand-primary/30 transition-all group"
              >
                <div className="text-5xl font-bold text-brand-primary mb-2">
                  {item.stat}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">
                  {item.label}
                </h3>
                <p className="text-slate-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção de Autoridade - Por que a AMG? */}
      <section className="overflow-hidden relative py-24 bg-white">
        <SectionBg src="galpao-vazio.jpg" tone="light" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-medium text-sm mb-4">
              <Building2 size={16} />
              DNA Industrial
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Por que a AMG?
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              O diferencial de quem entende a operação industrial de verdade
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {authorityPoints.map((point, index) => (
              <motion.div
                key={index}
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

          {/* Diferencial Rastreabilidade */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-slate-900 rounded-3xl p-8 md:p-12"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Rastreabilidade Técnica Completa
                </h3>
                <p className="text-slate-400 mb-6">
                  Ao final de cada projeto, você recebe um{" "}
                  <strong className="text-brand-primary">Dossiê Técnico</strong>{" "}
                  completo que inclui relatórios fotográficos detalhados,
                  memoriais descritivos, laudos de conformidade e ART emitida.
                  Para o Gestor de EHS, isso é ouro em auditorias.
                </p>
                <ul className="space-y-2 text-slate-400 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-brand-primary" />
                    Relatório fotográfico antes/durante/depois
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-brand-primary" />
                    Memorial descritivo técnico
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-brand-primary" />
                    ART e laudos de conformidade
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-brand-primary" />
                    Documentação de ativos para gestão patrimonial
                  </li>
                </ul>
              </div>
              <div className="bg-slate-800 rounded-2xl p-6">
                <div className="aspect-video bg-slate-700 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <FileCheck
                      size={64}
                      className="text-brand-primary mx-auto mb-4"
                    />
                    <p className="text-white font-semibold">
                      Dossiê Técnico AMG
                    </p>
                    <p className="text-slate-400 text-sm">
                      Documentação completa entregue
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Commitments ctaHref={whatsappHref("Quero conversar sobre a minha planta", "INFRA")} ctaLabel="Falar com um engenheiro" />

      {/* FAQ Section */}
      <section className="overflow-hidden py-24 bg-slate-900 relative">
        <SectionBg src="tubulacao-pb.jpg" tone="dark" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(240,196,45,0.05),transparent_50%)]" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] font-medium text-sm mb-4">
              <HelpCircle size={16} />
              Dúvidas Frequentes
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Perguntas e Respostas
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`rounded-2xl overflow-hidden border transition-all ${
                  openFaq === index
                    ? "bg-white/10 border-[var(--brand-primary)]/30"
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
                    <ChevronDown className="text-[var(--brand-primary)]" />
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
        </div>
      </section>

      {/* Formulário de contato */}
      <LeadFormSection
        refCode="INFRA"
        assunto="Infraestrutura industrial"
        title="Conte o desafio da sua planta e receba o diagnóstico gratuito."
        text="Deixe seus dados e um engenheiro da AMG entra em contato para entender a sua operação."
        bullets={["Diagnóstico técnico gratuito da sua planta", "Planejamento sem parar a produção", "ART e documentação completa"]}
      />

      {/* CTA Final */}
      <section className="py-24 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-primary)]/80 relative overflow-hidden">
        <SectionBg src="solda.jpg" tone="brand" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-4">
              Proteja seu patrimônio e impulsione sua operação
            </h2>
            <p className="text-[var(--slate-900)]/70 text-lg mb-8 max-w-2xl mx-auto">
              Engenharia de ponta a ponta com responsabilidade técnica integral.
              Converse com um engenheiro e receba um diagnóstico da sua planta.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20falar%20com%20Engenheiro%20sobre%20Adequação%20Urgente%20(ref.%20INFRA)"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-[var(--slate-900)] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl"
              >
                <MessageCircle size={20} />
                Falar com um engenheiro agora
              </motion.a>
            </div>
            <div className="mt-5">
              <CtaReassurance dark={false} />
            </div>
            <p className="text-[var(--slate-900)]/60 text-sm mt-6">
              AMG Soluções em Engenharia | Infraestrutura e Facilities
              Industrial | Santa Catarina
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
