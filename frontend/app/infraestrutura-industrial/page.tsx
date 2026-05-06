"use client";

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
  Zap,
  Users,
  Phone,
  Calendar,
  Sparkles,
  AlertCircle,
  X,
} from "lucide-react";
import Footer from "../components/Footer";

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
                <span>Oferta limitada: Diagnóstico gratuito</span>
              </div>
            </div>
            <motion.a
              href="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20solicitar%20meu%20diagnóstico%20gratuito"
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
            href="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20receber%20meu%20diagnóstico%20gratuito%20e%20desconto"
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

const painPoints = [
  {
    icon: Clock,
    title: "Paradas não programadas",
    description:
      "Suas instalações param de funcionar no momento mais crítico, prejudicando prazos de entrega",
  },
  {
    icon: TrendingUp,
    title: "Custos operacionais elevados",
    description:
      "Manutenções corretivas frequentes consomem o orçamento que deveria ir para crescimento",
  },
  {
    icon: Shield,
    title: "Riscos de segurança",
    description:
      "Instalações elétricas e mecânicas desatualizadas colocam sua equipe e patrimônio em risco",
  },
  {
    icon: Zap,
    title: "Baixa eficiência energética",
    description:
      "Sua planta consome mais energia do que deveria, reduzindo a competitividade",
  },
];

const transformations = [
  {
    stat: "-40%",
    label: "Redução de custos",
    description:
      "Com planejamento adequado, sua unidade fabril opera com eficiência máxima",
  },
  {
    stat: "+35%",
    label: "Produtividade",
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

const testimonials = [
  {
    name: "Carlos Mendes",
    role: "Diretor Industrial",
    company: "Metalúrgica Sul",
    text: "A AMG modernizou nossa unidade fabril completamente. Reduzimos paradas em 70% e expandimos a capacidade produtiva em 30% em apenas 6 meses de parceria.",
  },
  {
    name: "Ana Paula Rocha",
    role: "Gerente de Operações",
    company: "Indústria Alimentícia Norte",
    text: "Excelência técnica e comprometimento com prazos. A análise dimensional da AMG nos permitiu economizar 20% do investimento inicial previsto.",
  },
  {
    name: "Roberto Silva",
    role: "CEO",
    company: "Elite Móveis Corporativos",
    text: "Encontramos na AMG o parceiro estratégico que precisávamos para reestruturar nosso complexo industrial. Conhecimento técnico superior e resultados concretos.",
  },
];

const faqs = [
  {
    question: "Qual o prazo médio para projetos de instalações industriais?",
    answer:
      "O cronograma varia conforme a complexidade. Reformas pontuais em plantas fabris levam 4-8 semanas, ampliações médias de 2-4 meses, e grandes reestruturações de complexos industriais de 4-12 meses. Sempre estabelecemos cronogramas realistas e metas de entrega claras.",
  },
  {
    question: "É possível expandir sem parar a produção?",
    answer:
      "Absolutamente. É nossa especialidade. Desenvolvemos estratégias de implantação faseada que minimizam impactos na operação, frequentemente executando obras em turnos alternativos ou áreas isoladas para manter sua unidade produtiva funcionando.",
  },
  {
    question: "Como é estruturada a proposta comercial?",
    answer:
      "Iniciamos com uma visita técnica sem compromisso para avaliar suas instalações. Em até 48 horas, você recebe uma proposta detalhada contendo escopo técnico, cronograma de execução e investimento necessário. Transparência total desde o primeiro contato.",
  },
  {
    question: "As instalações atendem normas regulamentadoras?",
    answer:
      "Total conformidade garantida. Todos os projetos seguem rigorosamente as NRs (Normas Regulamentadoras), ABNT NBRs e códigos municipais. Entregamos laudos técnicos, ART's e toda documentação necessária para operação legal e segura.",
  },
  {
    question: "Existe garantia nos projetos executados?",
    answer:
      "Oferecemos garantia de 12 meses em toda obra civil e instalações, com suporte técnico contínuo. Também disponibilizamos planos de manutenção preventiva customizados para maximizar a vida útil dos ativos da sua planta.",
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
    // Simular envio
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-white)]">
      <StickyCTA />

      {/* Exit Popup */}
      <AnimatePresence>
        {showExitPopup && <ExitPopup onClose={() => setShowExitPopup(false)} />}
      </AnimatePresence>

      {/* Hero Section - Imersivo com Glassmorphism */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[var(--slate-900)]">
        {/* Background animado */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--slate-900)] via-[var(--slate-800)] to-[var(--slate-900)]" />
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
                    Diagnóstico Gratuito Limitado
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                >
                  Suas instalações industriais estão{" "}
                  <span className="text-[var(--brand-primary)]">
                    limitando seus resultados
                  </span>
                  ?
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-lg sm:text-xl text-white/70 mb-8 max-w-xl"
                >
                  Plantas fabris obsoletas, manutenções emergenciais e layouts
                  ineficientes erodem sua margem de lucro mensalmente. Conheça a
                  metodologia que já ajudou mais de 150 empresários a
                  transformarem seus complexos industriais.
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
                    href="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20meu%20diagnóstico%20gratuito"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 bg-[var(--brand-primary)] text-[var(--slate-900)] px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-[var(--brand-primary)]/25"
                  >
                    <Phone size={20} />
                    Quero Diagnóstico Gratuito
                  </motion.a>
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
                        Nossa equipe entrará em contato em até 24 horas.
                      </p>
                      <motion.a
                        href="https://api.whatsapp.com/send?phone=554799700333"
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
      <section className="py-12 bg-[var(--slate-900)] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

      {/* Desafios Section - Design sofisticado */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-medium text-sm mb-4">
              <AlertCircle size={16} />
              Diagnóstico de Gestão Industrial
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
              Sua planta industrial pode estar comprometendo seus resultados
            </h2>
            <p className="text-slate-400 text-lg mt-4 max-w-2xl mx-auto">
              Empresários que administram complexos fabris enfrentam desafios
              diários que impactam diretamente no lucro e na competitividade
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {painPoints.map((pain, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 border border-slate-700 hover:border-brand-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center mb-4">
                  <pain.icon size={24} className="text-slate-300" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {pain.title}
                </h3>
                <p className="text-slate-400 text-sm">{pain.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformações - Resultados Estratégicos */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

      {/* Testimonials */}
      <section className="py-24 bg-[var(--bg-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] font-medium text-sm mb-4">
              <Users size={16} />
              Depoimentos
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-4">
              O que dizem nossos clientes
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-[var(--slate-50)] rounded-3xl p-8 relative"
              >
                <div className="text-brand-primary text-4xl font-serif absolute top-4 left-6">
                  &ldquo;
                </div>
                <p className="text-[var(--text-primary)] mb-6 pt-6 relative z-10">
                  {testimonial.text}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--brand-primary)]/20 flex items-center justify-center text-[var(--brand-primary)] font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-[var(--text-primary)]">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-[var(--text-secondary)]">
                      {testimonial.role} • {testimonial.company}
                    </div>
                  </div>
                </div>
                <div className="flex gap-1 mt-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Sparkles
                      key={star}
                      size={16}
                      className="text-[var(--brand-primary)]"
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-[var(--slate-900)] relative">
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

      {/* CTA Final */}
      <section className="py-24 bg-gradient-to-br from-[var(--brand-primary)] to-[var(--brand-primary)]/80 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-4">
              Otimize sua unidade fabril agora
            </h2>
            <p className="text-[var(--slate-900)]/70 text-lg mb-8 max-w-2xl mx-auto">
              Avaliação técnica gratuita por tempo limitado. Vagas restantes:{" "}
              <strong className="text-[var(--slate-900)]">7</strong>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://api.whatsapp.com/send?phone=554799700333&text=Quero%20meu%20diagnóstico%20gratuito%20urgente"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-[var(--slate-900)] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl"
              >
                <Phone size={20} />
                Quero Meu Diagnóstico Agora
              </motion.a>
            </div>
            <p className="text-[var(--slate-900)]/60 text-sm mt-6">
              🎁 Benefício exclusivo: 10% de desconto no contrato para
              diagnósticos agendados esta semana
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
