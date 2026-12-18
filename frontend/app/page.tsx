"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  TrendingUp,
  Wallet,
  Settings,
  ChevronRight,
} from "lucide-react";
import Menu from "./components/Menu";
import Footer from "./components/Footer";

const stats = [
  {
    value: "22,3%",
    label: "Economia na construção",
    description:
      "Através da análise dimensional e redirecionamento de recursos",
    icon: Wallet,
  },
  {
    value: "6,9%",
    label: "Eficiência operacional",
    description:
      "Proporcionado pela organização de fluxo e redução operacional",
    icon: Settings,
  },
  {
    value: "4,0%",
    label: "Crescimento de mercado",
    description: "Crescimento empresarial contínuo preparado para sua empresa",
    icon: TrendingUp,
  },
];

const contactButtons = [
  {
    label: "Engenharia",
    text: "Gostaria de solicitar apoio à equipe de Engenharia da AMG.",
  },
  {
    label: "Orçamento",
    text: "Gostaria de solicitar um orçamento.",
  },
  {
    label: "Suporte Técnico",
    text: "Gostaria de solicitar suporte técnico à AMG",
  },
];

const quickLinks = [
  { href: "/", label: "Início" },
  { href: "/a-amg", label: "A AMG" },
  { href: "/especialidades", label: "Especialidades" },
  { href: "/solucoes", label: "Soluções Inteligentes" },
  { href: "/politica-de-privacidade", label: "Política de privacidade" },
  { href: "/termos-de-uso", label: "Termos de uso" },
];

export default function Home() {
  const whatsappUrl = (text: string) =>
    `https://api.whatsapp.com/send?phone=554799700333&text=${encodeURIComponent(`${text} (ref. SITE)`)}`;

  return (
    <div className="min-h-screen bg-[var(--bg-white)]">
      {/* Menu Component */}
      <Menu />

      {/* Hero Section */}
      <section className="relative bg-[var(--slate-900)] text-[var(--text-white)] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_var(--brand-primary-light)_0%,_transparent_50%)]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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
                Excelência em Engenharia Industrial
              </span>
            </motion.div>
            <motion.h1
              className="text-4xl lg:text-6xl font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Soluções Inteligentes para
              <span style={{ color: "var(--brand-primary)" }}>
                {" "}
                Construção Civil
              </span>
            </motion.h1>
            <motion.p
              className="text-lg lg:text-xl text-[var(--slate-400)] mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Bem-vindo à AMG Soluções em Engenharia, onde a inovação encontra a
              excelência na construção civil industrial. Transformamos desafios
              em conquistas, oferecendo soluções especializadas que impulsionam
              o crescimento e a eficiência dos seus projetos.
            </motion.p>
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.a
                href={whatsappUrl("Gostaria de solicitar um orçamento")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-lg"
                style={{
                  backgroundColor: "var(--brand-primary)",
                  color: "var(--text-primary)",
                }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                Solicitar Orçamento
                <ArrowRight size={18} />
              </motion.a>
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href="/especialidades"
                  className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-lg border border-[var(--border-light)] bg-[var(--bg-white)]/10 hover:bg-[var(--bg-white)]/20 text-[var(--text-white)] transition-colors"
                >
                  Nossas Especialidades
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[var(--slate-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="font-semibold text-sm uppercase tracking-wider"
              style={{ color: "var(--brand-primary)" }}
            >
              Nossos Números
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2 mb-4">
              Comprometimento total com o seu crescimento econômico
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              Projetamos visando sempre a sua economia e crescimento! Soluções
              inovadoras capazes de alavancar rapidamente a economia empresarial
              dos nossos clientes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-[var(--bg-white)] rounded-2xl p-8 shadow-sm border border-[var(--border-muted)] hover:shadow-md transition-shadow"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: "var(--brand-primary-light)" }}
                >
                  <stat.icon
                    style={{ color: "var(--brand-primary)" }}
                    size={28}
                  />
                </div>
                <div className="text-4xl font-bold text-[var(--text-primary)] mb-2">
                  {stat.value}
                </div>
                <h3 className="text-lg font-semibold text-[var(--slate-800)] mb-2">
                  {stat.label}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-[var(--bg-white)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                className="font-semibold text-sm uppercase tracking-wider"
                style={{ color: "var(--brand-primary)" }}
              >
                Entre em Contato
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2 mb-6">
                Contate nossa equipe
              </h2>
              <p className="text-[var(--text-secondary)] mb-8">
                Estamos prontos para atender suas necessidades. Escolha o canal
                mais adequado e fale diretamente com nossa equipe especializada.
              </p>

              <div className="space-y-4">
                {contactButtons.map((button, index) => (
                  <motion.a
                    key={index}
                    href={whatsappUrl(button.text)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-[var(--slate-50)] border border-[var(--border-light)] rounded-xl p-4 transition-all group hover:border-[var(--brand-primary)]"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ x: 4 }}
                  >
                    <span className="font-semibold text-[var(--slate-800)] group-hover:text-[var(--text-primary)]">
                      {button.label}
                    </span>
                    <ChevronRight
                      className="text-[var(--slate-400)] group-hover:text-[var(--brand-primary)]"
                      size={20}
                    />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="bg-[var(--slate-900)] rounded-2xl p-8 text-[var(--text-white)]"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h3 className="text-xl font-semibold mb-6">
                Informações de Contato
              </h3>

              <div className="space-y-6">
                {[
                  {
                    icon: MapPin,
                    label: "Localização",
                    value:
                      "Avenida Martin Luther, 111 – Sala 405\nBlumenau – Santa Catarina",
                    href: null,
                  },
                  {
                    icon: Clock,
                    label: "Expediente",
                    value: "Segunda a Sexta-feira\n08:00 às 18:00",
                    href: null,
                  },
                  {
                    icon: Phone,
                    label: "Telefone",
                    value: "(47) 9 9970-0333",
                    href: "tel:+554799700333",
                  },
                  {
                    icon: Mail,
                    label: "E-mail",
                    value: "amg@amgengenharia.eng.br",
                    href: "mailto:amg@amgengenharia.eng.br",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-4"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "rgba(240, 196, 45, 0.2)" }}
                    >
                      <item.icon
                        style={{ color: "var(--brand-primary)" }}
                        size={20}
                      />
                    </div>
                    <div>
                      <p className="font-medium text-[var(--text-white)] mb-1">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-[var(--slate-400)] text-sm hover:text-[var(--brand-primary)] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-[var(--slate-400)] text-sm whitespace-pre-line">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
