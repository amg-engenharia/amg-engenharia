import type { Metadata } from "next";
import Image from "next/image";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import Menu from "../components/Menu";
import Footer from "../components/Footer";
import { ClientLogos } from "../components/lp/ClientLogos";
import { FloatingWhatsApp } from "../components/lp/Conversion";
import {
  FinalCta,
  PageHero,
  PrimaryButton,
  ProcessSteps,
  SectionHeading,
  siteWhatsapp,
} from "../components/site/Institutional";

export const metadata: Metadata = {
  title: "Soluções Inteligentes",
  description:
    "Estruturação Projetada, metodologia BIM, eficiência energética e solar, incentivos fiscais e projetos especiais: soluções da AMG para a indústria crescer gastando menos.",
  alternates: { canonical: "/solucoes" },
};

/** Resultados médios da Estruturação Projetada, conforme o catálogo da AMG. */
const RESULTS = [
  { value: "22,3%", label: "de economia no custo da obra", text: "Com análise dimensional e melhor aproveitamento do espaço." },
  { value: "6,9%", label: "de eficiência operacional", text: "Média com a reorganização do fluxo produtivo." },
  { value: "3 a 4%", label: "de crescimento de mercado ao ano", text: "Com a estrutura pronta para a demanda dos próximos anos." },
];

const SOLUTIONS = [
  {
    title: "Metodologia BIM",
    image: "planta-azul.jpg",
    text: "Todos os projetos modelados e compatibilizados em BIM (Building Information Modeling). As interferências entre estrutura, instalações e arquitetura são resolvidas antes da obra, o que reduz prazo, retrabalho e desperdício.",
    bullets: ["Projetos integrados em um só modelo", "Quantitativos precisos de materiais", "Menos aditivos durante a obra"],
  },
  {
    title: "Eficiência energética e energia solar",
    image: "painel-eletrico.jpg",
    text: "Modernização de equipamentos e instalações elétricas e projetos de energia solar para reduzir a conta de energia. A economia gerada ajuda a financiar as próximas ampliações da empresa.",
    bullets: ["Diagnóstico do consumo", "Projeto fotovoltaico dimensionado", "Estudo de retorno do investimento"],
  },
  {
    title: "Incentivos fiscais",
    image: "medicao-tecnica.jpg",
    text: "Identificamos incentivos e linhas de financiamento que podem custear parte das melhorias e da modernização da empresa, e preparamos a parte técnica da documentação.",
    bullets: ["Mapeamento de oportunidades", "Documentação técnica", "Melhorias com parte do custo coberto"],
  },
  {
    title: "Padrões nacionais e internacionais",
    image: "laboratorio.jpg",
    text: "Projetos que seguem as normas brasileiras (ABNT e NRs) e os padrões exigidos por multinacionais e auditorias de clientes, preparando a sua planta para certificações e homologações.",
    bullets: ["Conformidade com ABNT e NRs", "Preparação para auditorias", "Padronização da planta"],
  },
  {
    title: "Projetos especiais",
    image: "tubulacao-pb.jpg",
    text: "Soluções sob medida para demandas fora do padrão: caldeiras, linhas de produção, redes de gases, ambientes controlados e instalações de processo.",
    bullets: ["Engenharia sob medida", "Integração com a operação existente", "Qualificação e documentação"],
  },
];

const FAQS = [
  {
    q: "Que tipo de empresa a AMG atende?",
    a: "Atendemos somente empresas: indústrias, transportadoras, operadores logísticos, armazéns, comércio de grande porte e investidores que constroem galpões para locação. Não fazemos obras residenciais.",
  },
  {
    q: "Em quais regiões vocês atendem?",
    a: "Nossa sede é em Blumenau (SC) e o atendimento prioritário é no Vale do Itajaí e na Grande Florianópolis. Atendemos também o restante de Santa Catarina e, conforme o serviço, outros estados do Sul.",
  },
  {
    q: "Como funciona o orçamento?",
    a: "Você conta a necessidade pelo WhatsApp, telefone ou formulário. Um engenheiro retorna em até 1 dia útil, entende o caso e, se preciso, agenda uma visita. Depois enviamos uma proposta por escrito com escopo, prazo e preço.",
  },
  {
    q: "Qual é o prazo de um projeto ou de uma obra?",
    a: "Depende do tamanho e do tipo de serviço. Um laudo pode sair em poucos dias; um galpão novo leva meses. O prazo de cada etapa fica descrito na proposta antes de começar. Os prazos de aprovação na prefeitura e nos bombeiros dependem desses órgãos, mas acompanhamos todo o processo.",
  },
  {
    q: "Os serviços têm responsável técnico?",
    a: "Sim. Todos os serviços têm ART (Anotação de Responsabilidade Técnica) registrada no CREA-SC e um engenheiro responsável que acompanha o trabalho do início ao fim.",
  },
  {
    q: "A obra vai parar a minha operação?",
    a: "Planejamos as etapas em torno da rotina da sua empresa, por áreas, turnos ou fins de semana quando necessário, para que a produção e a expedição continuem funcionando.",
  },
];

export default function SolucoesPage() {
  const wa = siteWhatsapp("Olá! Vim pela página Soluções Inteligentes e gostaria de conversar com a AMG.");

  return (
    <div className="min-h-screen bg-white">
      <Menu />

      <PageHero
        eyebrow="Soluções Inteligentes AMG"
        title="Engenharia que faz a sua empresa"
        highlight="crescer gastando menos."
        text="Mais do que construir, planejamos a estrutura da sua empresa para os próximos anos: espaço certo, fluxo eficiente, energia mais barata e investimento bem direcionado."
        image="/images/lp/bg/industria.jpg"
      >
        <PrimaryButton href={wa}>Conversar sobre a minha empresa</PrimaryButton>
      </PageHero>

      {/* Estruturação Projetada */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHeading
              center={false}
              eyebrow="Estruturação Projetada"
              title="Planejar hoje a fábrica que você vai precisar amanhã"
            />
            <div className="-mt-6 space-y-4 text-lg text-slate-600 leading-relaxed">
              <p>
                Na Estruturação Projetada, analisamos a operação da sua empresa (necessidade de espaço, fluxo
                produtivo e capacidade) e projetamos as adequações para que ela opere bem no médio prazo, sem
                sobrecarregar as linhas e sem obras improvisadas.
              </p>
              <p>
                O resultado é um investimento planejado, feito na ordem certa, que reduz custos e deixa a empresa
                pronta para crescer.
              </p>
            </div>
            <ul className="mt-8 space-y-3 text-slate-700">
              {[
                "Análise dimensional e otimização de layout",
                "Redimensionamento do fluxo operacional",
                "Plano de investimento por etapas",
              ].map((b) => (
                <li key={b} className="flex gap-3">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-amber-500" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
            <Image
              src="/images/lp/bg/empilhadeira.jpg"
              alt="Operação logística em armazém"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Resultados */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
            Resultados médios da Estruturação Projetada AMG
          </p>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {RESULTS.map((r) => (
              <div key={r.label} className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
                <div className="text-5xl font-extrabold text-[var(--brand-primary)]">{r.value}</div>
                <div className="mt-2 font-bold text-white">{r.label}</div>
                <p className="mt-2 text-sm text-white/65">{r.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-white/60 max-w-3xl mx-auto">
            Valores médios dos projetos de Estruturação Projetada. Em modernizações completas de unidades fabris, os
            resultados chegaram a 40% de redução dos custos operacionais e 35% de ganho de produtividade.
          </p>
        </div>
      </section>

      {/* Soluções */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Nossas soluções"
            title="Ferramentas para investir melhor"
            text="Cada solução pode ser contratada sozinha ou combinada com um projeto ou uma obra da AMG."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTIONS.map((s) => (
              <div key={s.title} className="overflow-hidden rounded-3xl bg-white border border-slate-200 shadow-sm">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={`/images/lp/bg/${s.image}`}
                    alt={s.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{s.text}</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-700">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-amber-500" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            <div className="flex flex-col justify-center rounded-3xl bg-slate-900 p-8 text-white">
              <h3 className="text-2xl font-bold">Não sabe por onde começar?</h3>
              <p className="mt-3 text-white/75">
                Conte o momento da sua empresa e um engenheiro indica quais soluções fazem sentido agora.
              </p>
              <div className="mt-6">
                <PrimaryButton href={wa}>Falar com um engenheiro</PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Processo */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Como trabalhamos" title="Do diagnóstico à entrega" />
          <ProcessSteps />
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Perguntas frequentes" title="Dúvidas comuns" />
          <div className="space-y-4">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-slate-200 bg-white p-6 open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                  {f.q}
                  <ChevronDown size={20} className="shrink-0 text-amber-500 transition group-open:rotate-180" />
                </summary>
                <p className="mt-4 text-slate-600 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ClientLogos />

      <FinalCta
        title="Vamos planejar o próximo passo da sua empresa?"
        text="Uma conversa sem compromisso com um engenheiro da AMG para entender o seu momento e as melhores opções."
        image="/images/lp/bg/galpao-vazio.jpg"
        whatsappText="Olá! Vim pela página Soluções Inteligentes e quero planejar uma melhoria na minha empresa."
      />

      <Footer />
      <FloatingWhatsApp href={wa} />
    </div>
  );
}
