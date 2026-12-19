"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Menu from "../components/Menu";
import Footer from "../components/Footer";
import { submitLead } from "../lib/leads";
import { ClientLogos } from "../components/lp/ClientLogos";
import { FloatingWhatsApp } from "../components/lp/Conversion";
import { InstagramIcon, LinkedinIcon, FacebookIcon } from "../components/SocialIcons";

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereço",
    content: "Av. Martin Luther, 111, sala 405",
    subContent: "Victor Konder, Blumenau (SC), CEP 89030-012",
    href: "https://www.google.com/maps/search/?api=1&query=Av.+Martin+Luther,+111,+Blumenau,+SC",
  },
  {
    icon: Phone,
    title: "Telefone e WhatsApp",
    content: "(47) 99970-0333",
    subContent: "Fale direto com um engenheiro",
    href: "tel:+554799700333",
  },
  {
    icon: Mail,
    title: "E-mail",
    content: "amg@amgengenharia.eng.br",
    subContent: "Retorno em até 1 dia útil",
    href: "mailto:amg@amgengenharia.eng.br",
  },
  {
    icon: Clock,
    title: "Horário",
    content: "Segunda a sexta",
    subContent: "Das 8h às 18h",
  },
];

const contactButtons = [
  {
    label: "Orçamento de obra ou projeto",
    text: "Olá! Vim pelo site e gostaria de um orçamento de obra ou projeto.",
    color: "var(--brand-primary)",
  },
  {
    label: "PPCI, laudos e vistorias",
    text: "Olá! Vim pelo site e preciso de ajuda com PPCI, laudo ou vistoria dos bombeiros.",
    color: "var(--slate-800)",
  },
  {
    label: "Qualificação térmica",
    text: "Olá! Vim pelo site e gostaria de um orçamento de qualificação térmica.",
    color: "var(--slate-800)",
  },
];

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const subjectLabels: Record<string, string> = {
    orcamento: "Solicitar Orçamento",
    construcao: "Construção ou ampliação de galpão",
    infra: "Infraestrutura industrial",
    ppci: "PPCI / sistema preventivo",
    laudos: "Laudos e ensaios técnicos",
    termica: "Qualificação térmica",
    projetos: "Projetos e aprovações",
    parceria: "Proposta de Parceria",
    outro: "Outro",
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSubmitError(false);
    const ok = await submitLead({
      nome: formData.name,
      email: formData.email,
      telefone: formData.phone,
      empresa: formData.company,
      assunto: subjectLabels[formData.subject] ?? formData.subject,
      mensagem: formData.message,
      ref: "SITE",
    });
    setSending(false);
    if (ok) setSubmitted(true);
    else setSubmitError(true);
  };

  const whatsappUrl = (text: string) =>
    `https://api.whatsapp.com/send?phone=554799700333&text=${encodeURIComponent(`${text} (ref. SITE)`)}`;

  return (
    <div className="min-h-screen bg-[var(--bg-white)]">
      {/* Menu Component */}
      <Menu />

      {/* Hero Section */}
      <section className="relative bg-[var(--slate-900)] text-[var(--text-white)] overflow-hidden">
        <Image
          src="/images/lp/bg/armazem-equipe.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/80" />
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
                Fale Conosco
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl lg:text-6xl font-bold leading-tight mb-6"
            >
              Entre em
              <span style={{ color: "var(--brand-primary)" }}> Contato</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg lg:text-xl text-white/80 max-w-2xl mx-auto"
            >
              Conte o que a sua empresa precisa. Um engenheiro da AMG retorna em
              até 1 dia útil, pelo canal que você preferir.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-20 bg-[var(--bg-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="p-6 rounded-xl border border-[var(--border-muted)] hover:border-[var(--brand-primary)] hover:shadow-md transition-all"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: "var(--brand-primary-light)" }}
                >
                  <info.icon
                    style={{ color: "var(--brand-primary)" }}
                    size={24}
                  />
                </div>
                <h3 className="font-semibold text-[var(--text-primary)] mb-1">
                  {info.title}
                </h3>
                {info.href ? (
                  <a
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-slate-900 font-medium hover:text-amber-600 hover:underline block"
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-[var(--text-primary)]">{info.content}</p>
                )}
                <p className="text-[var(--text-secondary)] text-sm">
                  {info.subContent}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Contact Buttons */}
      <section className="py-20 bg-[var(--slate-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span
              className="font-semibold text-sm uppercase tracking-wider"
              style={{ color: "var(--brand-primary)" }}
            >
              Contato Direto
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2">
              Fale pelo WhatsApp
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {contactButtons.map((button, index) => (
              <motion.a
                key={index}
                href={whatsappUrl(button.text)}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="flex items-center justify-between p-6 rounded-xl transition-all group"
                style={{
                  backgroundColor: button.color,
                  color:
                    button.color === "var(--brand-primary)"
                      ? "var(--text-primary)"
                      : "var(--text-white)",
                }}
              >
                <div>
                  <span className="font-semibold text-lg">{button.label}</span>
                  <p className="text-sm opacity-80">
                    Clique para iniciar conversa
                  </p>
                </div>
                <ArrowRight
                  size={24}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-[var(--bg-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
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
                Formulário
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2 mb-6">
                Envie sua Mensagem
              </h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="p-8 rounded-xl text-center"
                  style={{ backgroundColor: "var(--brand-primary-light)" }}
                >
                  <CheckCircle2
                    size={48}
                    style={{ color: "var(--brand-primary)" }}
                    className="mx-auto mb-4"
                  />
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
                    Mensagem Enviada!
                  </h3>
                  <p className="text-[var(--text-secondary)]">
                    Retornaremos em até 1 dia útil.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0, duration: 0.4 }}
                    >
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                        Nome *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-[var(--border-light)] focus:border-[var(--brand-primary)] focus:ring-1 focus:ring-[var(--brand-primary)] outline-none transition-all"
                        placeholder="Seu nome"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1, duration: 0.4 }}
                    >
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-[var(--border-light)] focus:border-[var(--brand-primary)] focus:ring-1 focus:ring-[var(--brand-primary)] outline-none transition-all"
                        placeholder="seu@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </motion.div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                    >
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                        Telefone
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 rounded-lg border border-[var(--border-light)] focus:border-[var(--brand-primary)] focus:ring-1 focus:ring-[var(--brand-primary)] outline-none transition-all"
                        placeholder="(00) 00000-0000"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, duration: 0.4 }}
                    >
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                        Empresa
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-lg border border-[var(--border-light)] focus:border-[var(--brand-primary)] focus:ring-1 focus:ring-[var(--brand-primary)] outline-none transition-all"
                        placeholder="Nome da empresa"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                      Assunto *
                    </label>
                    <select
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[var(--border-light)] focus:border-[var(--brand-primary)] focus:ring-1 focus:ring-[var(--brand-primary)] outline-none transition-all bg-[var(--bg-white)]"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                    >
                      <option value="">Selecione um assunto</option>
                      <option value="construcao">Construção ou ampliação de galpão</option>
                      <option value="infra">Infraestrutura industrial (reformas e adequações)</option>
                      <option value="ppci">PPCI / sistema preventivo contra incêndio</option>
                      <option value="laudos">Laudos e ensaios técnicos</option>
                      <option value="termica">Qualificação térmica</option>
                      <option value="projetos">Projetos e aprovações</option>
                      <option value="orcamento">Outro orçamento</option>
                      <option value="parceria">Proposta de parceria</option>
                      <option value="outro">Outro</option>
                    </select>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                      Mensagem *
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-[var(--border-light)] focus:border-[var(--brand-primary)] focus:ring-1 focus:ring-[var(--brand-primary)] outline-none transition-all resize-none"
                      placeholder="Descreva sua necessidade..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                    />
                  </motion.div>

                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.4 }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-lg transition-all disabled:opacity-60"
                    style={{
                      backgroundColor: "var(--brand-primary)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <Send size={18} />
                    {sending ? "Enviando..." : "Enviar Mensagem"}
                  </motion.button>
                  {submitError && (
                    <p className="text-sm text-red-600">
                      Não conseguimos enviar agora. Tente de novo ou fale com a
                      gente pelo WhatsApp (47) 99970-0333.
                    </p>
                  )}
                </form>
              )}
            </motion.div>

            {/* Map & Social */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div
                className="rounded-2xl overflow-hidden h-80"
                style={{ backgroundColor: "var(--slate-200)" }}
              >
                <iframe
                  src="https://www.google.com/maps?q=Av.+Martin+Luther,+111,+Victor+Konder,+Blumenau,+SC,+89030-012&output=embed"
                  title="Mapa: AMG Soluções em Engenharia, Av. Martin Luther, 111, Blumenau (SC)"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div
                className="p-8 rounded-2xl"
                style={{ backgroundColor: "var(--slate-900)" }}
              >
                <h3 className="text-xl font-semibold text-[var(--text-white)] mb-4">
                  Siga-nos
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/amgsolucoesemengenharia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram da AMG"
                    className="w-12 h-12 rounded-lg flex items-center justify-center transition-colors"
                    style={{ backgroundColor: "var(--slate-800)" }}
                  >
                    <InstagramIcon size={22} className="text-[var(--text-white)]" />
                  </a>
                  <a
                    aria-label="LinkedIn da AMG"
                    href="https://www.linkedin.com/company/amg-solu%C3%A7%C3%B5es-em-engenharia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg flex items-center justify-center transition-colors"
                    style={{ backgroundColor: "var(--slate-800)" }}
                  >
                    <LinkedinIcon size={22} className="text-[var(--text-white)]" />
                  </a>
                  <a
                    aria-label="Facebook da AMG"
                    href="https://www.facebook.com/profile.php?id=100078754160251"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-lg flex items-center justify-center transition-colors"
                    style={{ backgroundColor: "var(--slate-800)" }}
                  >
                    <FacebookIcon size={22} className="text-[var(--text-white)]" />
                  </a>
                </div>
                <p className="text-[var(--slate-400)] mt-4 text-sm">
                  Acompanhe nossas novidades e projetos nas redes sociais.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <ClientLogos />
      <Footer />
      <FloatingWhatsApp href={whatsappUrl("Olá! Vim pela página de Contato do site.")} />
    </div>
  );
}
