"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Building2,
  TrendingUp,
  Shield,
  Clock,
  CheckCircle2,
} from "lucide-react";
import Menu from "../components/Menu";
import Footer from "../components/Footer";

const values = [
  {
    icon: Target,
    title: "Excelência",
    description:
      "Buscamos a perfeição em cada projeto, com atenção meticulosa aos detalhes e compromisso com resultados superiores.",
  },
  {
    icon: Shield,
    title: "Integridade",
    description:
      "Atuamos com transparência, ética e honestidade em todas as nossas relações comerciais e profissionais.",
  },
  {
    icon: Users,
    title: "Colaboração",
    description:
      "Valorizamos o trabalho em equipe e parcerias estratégicas que geram resultados excepcionais para nossos clientes.",
  },
  {
    icon: TrendingUp,
    title: "Inovação",
    description:
      "Investimos constantemente em tecnologia e metodologias modernas para entregar soluções de ponta.",
  },
];

const differentials = [
  {
    icon: Award,
    title: "Experiência Comprovada",
    description: "Anos de atuação no mercado de engenharia industrial",
  },
  {
    icon: Building2,
    title: "Soluções Customizadas",
    description:
      "Projetos adaptados às necessidades específicas de cada cliente",
  },
  {
    icon: Clock,
    title: "Pontualidade",
    description: "Compromisso com prazos e entregas dentro do cronograma",
  },
  {
    icon: CheckCircle2,
    title: "Qualidade Garantida",
    description: "Processos certificados e rigoroso controle de qualidade",
  },
];

const milestones = [
  {
    year: "2023",
    title: "Fundação",
    description:
      "A AMG Soluções em Engenharia nasceu com o propósito de transformar o setor de construção civil industrial.",
  },
  {
    year: "2024",
    title: "Expansão",
    description:
      "Consolidação de parcerias estratégicas e ampliação da carteira de clientes em Santa Catarina.",
  },
  {
    year: "2025",
    title: "Inovação",
    description:
      "Implementação de metodologias lean e digitalização dos processos de gestão de projetos.",
  },
];

export default function AAMGPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-white)]">
      {/* Menu Component */}
      <Menu />

      {/* Hero Section */}
      <section className="relative bg-[var(--slate-900)] text-[var(--text-white)] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 70% 30%, rgba(240, 196, 45, 0.15) 0%, transparent 50%)",
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
              style={{
                backgroundColor: "var(--brand-primary-light)",
                border: "1px solid var(--brand-primary-border)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--brand-primary)" }}
              />
              <span
                className="text-sm font-medium"
                style={{ color: "var(--brand-primary)" }}
              >
                Conheça a AMG
              </span>
            </motion.div>
            <motion.h1
              className="text-4xl lg:text-6xl font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Excelência em
              <span style={{ color: "var(--brand-primary)" }}>
                {" "}
                Engenharia Industrial
              </span>
            </motion.h1>
            <motion.p
              className="text-lg lg:text-xl text-[var(--slate-400)] max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              Somos uma empresa especializada em soluções de engenharia para o
              setor industrial, comprometida em transformar desafios em
              resultados concretos e mensuráveis.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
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
                Quem Somos
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2 mb-6">
                Transformando Desafios em Conquistas
              </h2>
              <div className="space-y-4 text-[var(--text-secondary)]">
                <p>
                  A AMG Soluções em Engenharia é uma empresa dedicada ao setor
                  de construção civil industrial, com foco em entregar soluções
                  inovadoras que impulsionam a eficiência e produtividade dos
                  nossos clientes.
                </p>
                <p>
                  Nossa equipe multidisciplinar combina expertise técnica com
                  visão estratégica, permitindo-nos oferecer desde consultoria
                  especializada até a execução completa de projetos complexos.
                </p>
                <p>
                  Acreditamos que cada projeto é uma oportunidade de criar valor
                  real, reduzindo custos operacionais e maximizando resultados
                  através de metodologias comprovadas.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div
                className="rounded-2xl p-8 lg:p-12"
                style={{ backgroundColor: "var(--slate-50)" }}
              >
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: "22%", label: "Economia Média" },
                    { value: "50+", label: "Projetos Entregues" },
                    { value: "6%", label: "Eficiência Operacional" },
                    { value: "100%", label: "Comprometimento" },
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      className="text-center"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    >
                      <div
                        className="text-4xl lg:text-5xl font-bold mb-2"
                        style={{ color: "var(--brand-primary)" }}
                      >
                        {stat.value}
                      </div>
                      <p className="text-[var(--text-secondary)] text-sm">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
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
              Nossa Essência
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2">
              Propósito e Diretrizes
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Mission */}
            <motion.div
              className="bg-[var(--bg-white)] rounded-2xl p-8 shadow-sm border border-[var(--border-muted)]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0 }}
              whileHover={{ y: -4 }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: "var(--brand-primary-light)" }}
              >
                <Target style={{ color: "var(--brand-primary)" }} size={28} />
              </div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                Missão
              </h3>
              <p className="text-[var(--text-secondary)]">
                Proporcionar soluções em engenharia industrial que maximizem a
                eficiência e reduzam custos, contribuindo para o crescimento
                sustentável dos nossos clientes.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              className="bg-[var(--bg-white)] rounded-2xl p-8 shadow-sm border border-[var(--border-muted)]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: "var(--brand-primary-light)" }}
              >
                <Eye style={{ color: "var(--brand-primary)" }} size={28} />
              </div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                Visão
              </h3>
              <p className="text-[var(--text-secondary)]">
                Ser referência em soluções inteligentes para engenharia
                industrial no Brasil, reconhecida pela inovação e resultados
                excepcionais.
              </p>
            </motion.div>

            {/* Values */}
            <motion.div
              className="bg-[var(--bg-white)] rounded-2xl p-8 shadow-sm border border-[var(--border-muted)]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -4 }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                style={{ backgroundColor: "var(--brand-primary-light)" }}
              >
                <Heart style={{ color: "var(--brand-primary)" }} size={28} />
              </div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                Valores
              </h3>
              <p className="text-[var(--text-secondary)]">
                Excelência, integridade, inovação e compromismo com resultados
                sustentáveis. Colocamos o cliente no centro de todas as nossas
                decisões.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 bg-[var(--bg-white)]">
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
              Nossos Princípios
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2">
              O que nos Define
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="group p-6 rounded-xl border border-[var(--border-light)] hover:border-[var(--brand-primary)] transition-all hover:shadow-md"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: "var(--brand-primary-light)" }}
                >
                  <value.icon
                    style={{ color: "var(--brand-primary)" }}
                    size={24}
                  />
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                  {value.title}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-20 bg-[var(--slate-900)] text-[var(--text-white)]">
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
              Por que AMG
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-2">
              Nossos Diferenciais
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {differentials.map((diff, index) => (
              <motion.div
                key={index}
                className="p-6 rounded-xl"
                style={{ backgroundColor: "rgba(30, 41, 59, 0.5)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: "var(--brand-primary-light)" }}
                >
                  <diff.icon
                    style={{ color: "var(--brand-primary)" }}
                    size={24}
                  />
                </div>
                <h3 className="text-lg font-semibold mb-2">{diff.title}</h3>
                <p className="text-[var(--slate-400)] text-sm">
                  {diff.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[var(--bg-white)]">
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
              Nossa Jornada
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mt-2">
              Trajetória de Sucesso
            </h2>
          </motion.div>

          <div className="relative">
            <div
              className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 hidden md:block"
              style={{ backgroundColor: "var(--border-light)" }}
            />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                >
                  <div className="flex-1 text-center md:text-left">
                    <div
                      className="inline-block px-4 py-1 rounded-full text-sm font-semibold mb-2"
                      style={{
                        backgroundColor: "var(--brand-primary-light)",
                        color: "var(--brand-primary)",
                      }}
                    >
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-[var(--text-secondary)]">
                      {milestone.description}
                    </p>
                  </div>
                  <motion.div
                    className="w-4 h-4 rounded-full hidden md:block z-10"
                    style={{ backgroundColor: "var(--brand-primary)" }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.15 + 0.2 }}
                  />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--slate-50)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text-primary)] mb-4">
            Pronto para Transformar seu Projeto?
          </h2>
          <p className="text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e descubra como podemos ajudar sua empresa
            a alcançar novos patamares de eficiência e resultados.
          </p>
          <a
            href="https://api.whatsapp.com/send?phone=554799700333&text=Gostaria%20de%20conhecer%20mais%20sobre%20a%20AMG%20(ref.%20SITE)"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-lg transition-all hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--brand-primary)",
              color: "var(--text-primary)",
            }}
          >
            Falar com Especialista
          </a>
        </div>
      </section>
      <Footer />
    </div>
  );
}
