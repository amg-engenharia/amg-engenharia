import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Menu from "../components/Menu";
import Footer from "../components/Footer";
import { ClientLogos } from "../components/lp/ClientLogos";
import { FloatingWhatsApp } from "../components/lp/Conversion";
import {
  FinalCta,
  MORE_SERVICES,
  PageHero,
  PrimaryButton,
  SectionHeading,
  SERVICES,
  siteWhatsapp,
} from "../components/site/Institutional";

export const metadata: Metadata = {
  title: "Especialidades",
  description:
    "Construção e ampliação de galpões, infraestrutura industrial, PPCI, laudos e ensaios técnicos, qualificação térmica, projetos com aprovação, administração de obras, caldeiras e projetos especiais. AMG Soluções em Engenharia, Blumenau (SC).",
  alternates: { canonical: "/especialidades" },
};

/** Disciplinas de projeto que a AMG desenvolve (catálogo AMG). */
const DISCIPLINES = [
  {
    area: "Civil e arquitetura",
    items: [
      "Arquitetônico legal e executivo",
      "Estrutural e fundações",
      "Cobertura e alvenaria",
      "Terraplenagem e pavimentação",
      "Topografia e acesso viário",
      "Drenagem pluvial",
    ],
  },
  {
    area: "Instalações",
    items: [
      "Hidrossanitário",
      "Preventivo contra incêndio (PPCI)",
      "Rede de gases e GLP",
      "Climatização",
      "Infraestrutura de dados, segurança e CFTV",
      "Estações de tratamento",
    ],
  },
  {
    area: "Elétrica e mecânica",
    items: [
      "Baixa e alta tensão",
      "Subestação",
      "Automação elétrica e industrial",
      "Linhas de produção",
      "Caldeiras e troca de calor",
      "Projeto mecânico",
    ],
  },
  {
    area: "Ambiental e aprovações",
    items: [
      "Licenciamento ambiental (LAP, LAI e LAO)",
      "Tratamento de resíduos e efluentes",
      "Alvará e habite-se na prefeitura",
      "Alvará e habite-se no Corpo de Bombeiros",
      "Memoriais descritivos e de cálculo",
      "Compatibilização em BIM",
    ],
  },
];

export default function EspecialidadesPage() {
  const wa = siteWhatsapp("Olá! Vim pela página de Especialidades e gostaria de um orçamento.");

  return (
    <div className="min-h-screen bg-white">
      <Menu />

      <PageHero
        eyebrow="Nossas especialidades"
        title="Engenharia completa para"
        highlight="galpões, indústrias e armazéns."
        text="Do terreno vazio ao alvará de funcionamento, da reforma da fábrica ao laudo para a vistoria: veja como a AMG pode ajudar a sua empresa."
        image="/images/lp/bg/estrutura-cobertura.jpg"
      >
        <PrimaryButton href={wa}>Pedir um orçamento</PrimaryButton>
      </PageHero>

      {/* Serviços principais, alternando foto e texto */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Serviços principais"
            title="Cada serviço com uma equipe que conhece o assunto"
            text="Clique em um serviço para ver os detalhes, as perguntas frequentes e falar direto com o engenheiro da área."
          />
          <div className="space-y-20">
            {SERVICES.map((s, i) => (
              <div
                key={s.id}
                id={s.id}
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center scroll-mt-32 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg bg-slate-900">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="text-5xl font-extrabold text-[var(--brand-primary)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-2xl md:text-3xl font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-4 text-lg text-slate-600">{s.short}</p>
                  <ul className="mt-6 space-y-3 text-slate-700">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-amber-500" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={s.href}
                    className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800 transition"
                  >
                    Ver detalhes do serviço
                    <ArrowRight size={18} className="text-[var(--brand-primary)]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços complementares */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Também fazemos"
            title="Projetos, gestão de obras e soluções sob medida"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {MORE_SERVICES.map((m) => (
              <div key={m.title} className="overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-sm">
                <div className="relative aspect-[16/10]">
                  <Image src={m.image} alt={m.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-bold text-slate-900">{m.title}</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disciplinas de projeto */}
      <section className="relative overflow-hidden py-24 bg-slate-950">
        <Image src="/images/lp/bg/plantas.jpg" alt="" fill sizes="100vw" className="object-cover opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="Projetos que desenvolvemos"
            title="Todos os projetos que a sua obra precisa, compatibilizados"
            text="Projetos em BIM, com memorial e ART, prontos para aprovação nos órgãos e para a execução."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DISCIPLINES.map((d) => (
              <div key={d.area} className="rounded-3xl bg-white/5 border border-white/10 p-7">
                <h3 className="text-lg font-bold text-[var(--brand-primary)]">{d.area}</h3>
                <ul className="mt-4 space-y-2 text-sm text-white/80">
                  {d.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-primary)]" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientLogos />

      <FinalCta
        title="Não achou o serviço que procura?"
        text="Fale com a gente. Se for engenharia para a sua empresa, provavelmente a AMG resolve, e se não for, indicamos quem resolve."
        image="/images/lp/bg/soldador-viga.jpg"
        whatsappText="Olá! Vim pela página de Especialidades e queria saber se a AMG faz um serviço."
      />

      <Footer />
      <FloatingWhatsApp href={wa} />
    </div>
  );
}
