import type { Metadata } from "next";
import Image from "next/image";
import {
  Target,
  Eye,
  Heart,
  UserCheck,
  FileCheck2,
  Layers,
  ClipboardList,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import Menu from "../components/Menu";
import Footer from "../components/Footer";
import { ClientLogos } from "../components/lp/ClientLogos";
import { FloatingWhatsApp } from "../components/lp/Conversion";
import {
  FinalCta,
  NumbersStrip,
  PageHero,
  PrimaryButton,
  ProcessSteps,
  SectionHeading,
  siteWhatsapp,
} from "../components/site/Institutional";

export const metadata: Metadata = {
  title: "Sobre a AMG",
  description:
    "Conheça a AMG Soluções em Engenharia, de Blumenau (SC): engenharia civil industrial para galpões, indústrias e armazéns, com mais de 150 empresas atendidas e mais de 15 anos de experiência.",
  alternates: { canonical: "/a-amg" },
};

const PILLARS = [
  {
    icon: Target,
    title: "Missão",
    text: "Resolver a engenharia das empresas com projetos e obras bem planejados, que reduzem custos, cumprem as normas e permitem que a operação cresça com segurança.",
  },
  {
    icon: Eye,
    title: "Visão",
    text: "Ser a engenharia de confiança da indústria e da logística em Santa Catarina, lembrada por cumprir o que promete.",
  },
  {
    icon: Heart,
    title: "Valores",
    text: "Ética e transparência, responsabilidade técnica, compromisso com prazos, segurança das pessoas e respeito ao investimento do cliente.",
  },
];

const DIFFERENTIALS = [
  {
    icon: Layers,
    title: "Uma engenharia para tudo",
    text: "Projeto, aprovação, obra, PPCI e laudos com a mesma equipe. Menos fornecedores, menos retrabalho e um responsável só.",
  },
  {
    icon: UserCheck,
    title: "Engenheiro responsável",
    text: "Cada cliente tem um engenheiro que conhece o caso e acompanha o trabalho do início ao fim.",
  },
  {
    icon: ClipboardList,
    title: "Proposta clara",
    text: "Escopo, prazo e preço por escrito antes de começar. O que está fora do escopo também fica dito.",
  },
  {
    icon: FileCheck2,
    title: "Documentação em dia",
    text: "ART no CREA-SC, memoriais, laudos e relatórios entregues, prontos para auditorias e vistorias.",
  },
];

export default function AAMGPage() {
  const wa = siteWhatsapp("Olá! Vim pelo site e gostaria de conhecer melhor a AMG.");

  return (
    <div className="min-h-screen bg-white">
      <Menu />

      <PageHero
        eyebrow="Conheça a AMG"
        title="Engenharia que sustenta o crescimento"
        highlight="da sua empresa."
        text="Somos uma empresa de engenharia civil industrial de Blumenau (SC). Projetamos, construímos e regularizamos galpões, indústrias e armazéns para empresas que precisam crescer sem parar a operação."
        image="/images/lp/bg/engenheiros-obra.jpg"
        imagePosition="center 30%"
      >
        <PrimaryButton href={wa}>Falar com a AMG</PrimaryButton>
      </PageHero>

      <NumbersStrip />

      {/* Quem somos */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHeading
              center={false}
              eyebrow="Quem somos"
              title="O alicerce técnico para a sua empresa crescer"
            />
            <div className="-mt-6 space-y-4 text-lg text-slate-600 leading-relaxed">
              <p>
                A AMG Soluções em Engenharia nasceu para resolver um problema comum na indústria: obras e
                adequações tocadas por vários fornecedores, sem ninguém responsável pelo todo. Por isso reunimos em
                uma só equipe o projeto, a aprovação, a execução e a regularização.
              </p>
              <p>
                Construímos e ampliamos galpões industriais e logísticos no modelo Turn Key e Built to Suit,
                cuidamos da infraestrutura de fábricas em funcionamento, regularizamos o sistema preventivo contra
                incêndio e fazemos laudos, ensaios e qualificação térmica.
              </p>
              <p>
                Os projetos são compatibilizados em BIM para que os problemas apareçam na tela, e não no canteiro.
                Cada trabalho tem um engenheiro responsável, proposta por escrito e ART registrada no CREA-SC.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 text-slate-700">
              <MapPin className="text-amber-500" size={22} />
              <span>
                Sede em Blumenau, com atendimento prioritário no Vale do Itajaí e na Grande Florianópolis.
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/lp/bg/engenheiro-projeto.jpg"
                alt="Engenheiro analisando projeto"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-12 relative aspect-[3/4] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/lp/laudos-teste-pressao.jpg"
                alt="Engenheiro da AMG fazendo teste de pressão em hidrante"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Missão, visão e valores */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Nossa essência" title="Propósito e princípios" />
          <div className="grid md:grid-cols-3 gap-6">
            {PILLARS.map((p) => (
              <div key={p.title} className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900">
                  <p.icon size={26} className="text-[var(--brand-primary)]" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{p.title}</h3>
                <p className="mt-3 text-slate-600 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="relative overflow-hidden py-24 bg-slate-950">
        <Image
          src="/images/lp/bg/vigas-aco.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading dark eyebrow="Por que a AMG" title="O que muda quando a AMG cuida da sua obra" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIFFERENTIALS.map((d) => (
              <div key={d.title} className="rounded-3xl bg-white/5 border border-white/10 p-7 backdrop-blur-sm">
                <d.icon size={28} className="text-[var(--brand-primary)]" />
                <h3 className="mt-5 text-lg font-bold text-white">{d.title}</h3>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Segmentos */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
            <Image
              src="/images/lp/bg/fabrica-interior.jpg"
              alt="Interior de fábrica"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              center={false}
              eyebrow="Onde atuamos"
              title="Experiência nos mais diversos segmentos"
              text="Indústrias, operações logísticas, armazéns e investidores que constroem para locar."
            />
            <ul className="-mt-6 grid sm:grid-cols-2 gap-3 text-slate-700">
              {[
                "Metalúrgica e siderúrgica",
                "Têxtil",
                "Química",
                "Alimentícia",
                "Automotiva e autopeças",
                "Papel e celulose",
                "Transportes e logística",
                "Farmacêutica e cadeia do frio",
                "Comércio e serviços",
                "Galpões para locação (BTS)",
              ].map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-amber-500" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Como trabalhamos */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Como trabalhamos" title="Um processo simples e transparente" />
          <ProcessSteps />
        </div>
      </section>

      <ClientLogos />

      <FinalCta
        title="Vamos conversar sobre o seu projeto?"
        text="Conte o que a sua empresa precisa. Um engenheiro da AMG retorna em até 1 dia útil com o caminho mais seguro para resolver."
        image="/images/lp/bg/estrutura-cobertura.jpg"
        whatsappText="Olá! Vim pela página A AMG e gostaria de conversar sobre um projeto."
      />

      <Footer />
      <FloatingWhatsApp href={wa} />
    </div>
  );
}
