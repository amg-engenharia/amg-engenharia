import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, Factory, Truck, Snowflake, Building2 } from "lucide-react";
import Menu from "./components/Menu";
import Footer from "./components/Footer";
import { ClientLogos } from "./components/lp/ClientLogos";
import { Commitments, CtaReassurance, FloatingWhatsApp } from "./components/lp/Conversion";
import { LeadForm } from "./components/lp/LeadForm";
import {
  ContactList,
  FinalCta,
  NumbersStrip,
  PrimaryButton,
  ProcessSteps,
  SecondaryButton,
  SectionHeading,
  ServiceCards,
  SITE_REF,
  siteWhatsapp,
} from "./components/site/Institutional";

export const metadata: Metadata = {
  title: {
    absolute: "AMG Soluções em Engenharia | Galpões, infraestrutura industrial e PPCI em SC",
  },
  description:
    "Engenharia civil industrial em Blumenau (SC): construção e ampliação de galpões, infraestrutura industrial, PPCI, laudos e ensaios técnicos e qualificação térmica. Mais de 150 empresas atendidas, ART em todos os serviços.",
  alternates: { canonical: "/" },
};

const SEGMENTS = [
  {
    icon: Factory,
    title: "Indústrias",
    text: "Metalúrgicas, têxteis, químicas, alimentícias e demais segmentos industriais.",
    image: "industria.jpg",
  },
  {
    icon: Truck,
    title: "Logística e transportes",
    text: "Transportadoras, centros de distribuição e operadores logísticos.",
    image: "centro-logistico.jpg",
  },
  {
    icon: Snowflake,
    title: "Armazéns e cadeia do frio",
    text: "Armazéns de medicamentos, alimentos, câmaras frias e veículos refrigerados.",
    image: "farmaceutica.jpg",
  },
  {
    icon: Building2,
    title: "Investidores e comércio",
    text: "Galpões para locação (BTS), centros comerciais e edificações de uso coletivo.",
    image: "galpao-vazio.jpg",
  },
];

export default function Home() {
  const wa = siteWhatsapp("Olá! Vim pelo site e gostaria de falar com um engenheiro da AMG.");

  return (
    <div className="min-h-screen bg-white">
      <Menu />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <Image
          src="/images/lp/construcao-hero.jpg"
          alt="Estrutura metálica de galpão industrial em construção"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-900/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 bg-[var(--brand-primary)]/10 border border-[var(--brand-primary)]/30">
              <ShieldCheck size={16} className="text-[var(--brand-primary)]" />
              <span className="text-sm font-medium text-[var(--brand-primary)]">
                Engenharia civil industrial em Santa Catarina
              </span>
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              O seu galpão construído, ampliado e regularizado
              <span className="text-[var(--brand-primary)]"> por uma só engenharia.</span>
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-white/80 max-w-2xl">
              A AMG projeta, constrói e mantém em dia galpões, indústrias e armazéns. Do projeto ao alvará,
              do PPCI à qualificação térmica, com um engenheiro responsável do início ao fim.
            </p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-3 text-white/90">
              {[
                "Mais de 150 empresas atendidas",
                "ART em todos os serviços",
                "Proposta com escopo, prazo e preço",
                "Retorno em até 1 dia útil",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-[var(--brand-primary)]" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <PrimaryButton href={wa}>Falar com um engenheiro</PrimaryButton>
              <SecondaryButton href="/especialidades">Conhecer os serviços</SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      <NumbersStrip />

      {/* Serviços */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="O que fazemos"
            title="Tudo o que a estrutura da sua empresa precisa, em um só lugar"
            text="Em vez de contratar um projetista, um construtor e um consultor de incêndio separados, você fala com uma equipe que cuida de tudo e responde pelo resultado."
          />
          <ServiceCards />
        </div>
      </section>

      {/* Faixa de imagem */}
      <section className="relative overflow-hidden bg-slate-900">
        <Image
          src="/images/lp/bg/estrutura-metalica.jpg"
          alt="Estrutura metálica de cobertura vista de baixo"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/80 to-slate-900/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
              Por que isso importa
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-white leading-tight">
              Obra parada, alvará vencido e vistoria reprovada custam caro.
            </h2>
            <p className="mt-5 text-lg text-white/80">
              Planejamos cada etapa para que a sua operação continue funcionando, os prazos sejam cumpridos e a
              documentação saia certa na primeira vez.
            </p>
          </div>
          <ul className="space-y-4">
            {[
              ["Projetos compatibilizados em BIM", "Interferências resolvidas no projeto, não no canteiro."],
              ["Aprovação acompanhada", "Prefeitura e Corpo de Bombeiros com quem conhece o processo."],
              ["Obra sem parar a operação", "Etapas planejadas em torno da rotina da sua empresa."],
            ].map(([t, d]) => (
              <li key={t} className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur-sm">
                <p className="font-bold text-white">{t}</p>
                <p className="text-white/70 text-sm mt-1">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Segmentos */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Para quem trabalhamos"
            title="Engenharia para quem não pode parar"
            text="Atendemos exclusivamente empresas: indústrias, operações logísticas e investidores, principalmente no Vale do Itajaí e na Grande Florianópolis."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SEGMENTS.map((s) => (
              <figure
                key={s.title}
                className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-slate-900 shadow-md"
              >
                <Image
                  src={`/images/lp/bg/${s.image}`}
                  alt={s.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/30 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <s.icon size={26} className="text-[var(--brand-primary)] mb-3" />
                  <p className="text-lg font-bold">{s.title}</p>
                  <p className="text-sm text-white/75 mt-1">{s.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Como trabalhamos */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Como trabalhamos"
            title="Do primeiro contato à entrega, sem surpresas"
          />
          <ProcessSteps dark />
          <div className="mt-12 flex flex-col items-center gap-4">
            <PrimaryButton href={wa}>Começar pela conversa com um engenheiro</PrimaryButton>
            <CtaReassurance />
          </div>
        </div>
      </section>

      <Commitments ctaHref={wa} ctaLabel="Falar com a AMG pelo WhatsApp" />

      <FinalCta
        title="Tem um projeto, uma obra ou uma vistoria pela frente?"
        text="Conte o que você precisa. Um engenheiro da AMG avalia o caso e indica o caminho mais rápido e seguro, sem compromisso."
        image="/images/lp/bg/armazem-equipe.jpg"
        whatsappText="Olá! Vim pelo site e tenho um projeto para conversar com a AMG."
      />

      {/* Logos de clientes */}
      <ClientLogos />

      {/* Contato */}
      <section id="contato" className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(240,196,45,0.12),transparent_45%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
              Fale com a AMG
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Prefere que a gente entre em contato?
            </h2>
            <p className="mt-5 text-lg text-white/75">
              Deixe seus dados e um engenheiro retorna em até 1 dia útil. Se preferir, chame direto no WhatsApp.
            </p>
            <div className="mt-10">
              <ContactList />
            </div>
          </div>
          <LeadForm refCode={SITE_REF} assunto="Contato pelo site (página inicial)" />
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp href={wa} />
    </div>
  );
}
