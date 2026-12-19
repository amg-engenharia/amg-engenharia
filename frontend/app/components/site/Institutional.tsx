import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  MapPin,
  Clock,
  Phone,
  Mail,
} from "lucide-react";
import { CtaReassurance } from "../lp/Conversion";

/** Código de origem dos contatos que vêm das páginas institucionais. */
export const SITE_REF = "SITE";

/** Link do WhatsApp da AMG com a mensagem pronta e a origem (ref.) no fim. */
export const siteWhatsapp = (text: string) =>
  `https://api.whatsapp.com/send?phone=554799700333&text=${encodeURIComponent(`${text} (ref. ${SITE_REF})`)}`;

/** Serviços da AMG, na ordem em que aparecem no site. */
export const SERVICES = [
  {
    id: "construcao",
    title: "Construção e ampliação de galpões",
    short:
      "Galpões industriais e logísticos, centros de distribuição e ampliações, no modelo Turn Key ou Built to Suit (BTS).",
    bullets: [
      "Projeto, aprovação e execução coordenados por uma só engenharia",
      "Galpões novos, ampliações e mezaninos",
      "Entrega com habite-se e alvarás",
    ],
    image: "/images/lp/construcao-hero.jpg",
    href: "/construcao-e-ampliacao",
  },
  {
    id: "infra",
    title: "Infraestrutura industrial",
    short:
      "Reformas, adequações e melhorias em fábricas, galpões e armazéns, sem parar a sua operação.",
    bullets: [
      "Reformas estruturais, pisos, coberturas e layout",
      "Adequações às normas regulamentadoras (NR-10, NR-13, NR-35)",
      "Redes de utilidades: água, gases e ar comprimido",
    ],
    image: "/images/lp/infra-hero.jpg",
    href: "/infraestrutura-industrial",
  },
  {
    id: "ppci",
    title: "PPCI e sistema preventivo contra incêndio",
    short:
      "Projeto, adequação e regularização do sistema preventivo junto ao Corpo de Bombeiros.",
    bullets: [
      "Projeto Preventivo Contra Incêndio (PPCI)",
      "Adequações para vistoria e renovação do alvará",
      "Acompanhamento do processo até a aprovação",
    ],
    image: "/images/lp/ppci-teste-alarme.jpg",
    href: "/ppci",
  },
  {
    id: "laudos",
    title: "Laudos e ensaios técnicos",
    short:
      "Testes, inspeções e laudos com ART dos sistemas preventivos, hidrantes, alarmes e redes de GLP.",
    bullets: [
      "Teste de estanqueidade e vazão de hidrantes",
      "Laudos de alarme, iluminação de emergência e GLP",
      "Comissionamento de sistemas para o Corpo de Bombeiros",
    ],
    image: "/images/lp/laudos-teste-pressao.jpg",
    href: "/laudos-e-ensaios",
  },
  {
    id: "termica",
    title: "Qualificação térmica",
    short:
      "Mapeamento e qualificação térmica de armazéns, câmaras frias e veículos da cadeia do frio.",
    bullets: [
      "Estudos para ambientes climatizados, refrigerados e congelados",
      "Sensores calibrados e relatório pronto para auditoria",
      "Atende exigências da Anvisa para medicamentos e alimentos",
    ],
    image: "/images/lp/termica-hero.jpg",
    href: "/qualificacao-termica",
  },
] as const;

/** Serviços complementares, sem landing page própria. */
export const MORE_SERVICES = [
  {
    title: "Projetos e aprovações",
    text: "Projetos arquitetônico, estrutural, de fundações, hidrossanitário, elétrico, terraplenagem e pavimentação, compatibilizados em BIM, com o processo de alvará e habite-se na prefeitura e nos bombeiros.",
    image: "/images/lp/bg/planta-azul.jpg",
  },
  {
    title: "Administração de obras",
    text: "Planejamento, cronograma, controle de insumos e fiscalização do início ao fim da obra, com um engenheiro dedicado e relatórios do andamento real.",
    image: "/images/lp/bg/engenheiros-obra.jpg",
  },
  {
    title: "Caldeiras e projetos especiais",
    text: "Projetos mecânicos, caldeiras, troca de calor, linhas de produção e redes de gases, além de soluções sob medida para cada operação.",
    image: "/images/lp/bg/tubulacao-industrial.jpg",
  },
] as const;

/** Números confirmados pela AMG (Registro de decisões, 18 e 19/12/2026). */
export const NUMBERS = [
  { value: "+150", label: "empresas atendidas" },
  { value: "15+", label: "anos de experiência" },
  { value: "98%", label: "de clientes satisfeitos" },
  { value: "1 dia útil", label: "para o primeiro retorno" },
];

export const PROCESS = [
  {
    title: "Conversa e diagnóstico",
    text: "Você explica a necessidade e um engenheiro avalia o local, os documentos e as exigências que se aplicam.",
  },
  {
    title: "Proposta por escrito",
    text: "Escopo, prazo e preço detalhados antes de começar. Sem custos escondidos e sem surpresa no meio do caminho.",
  },
  {
    title: "Execução acompanhada",
    text: "Um engenheiro responsável conduz o trabalho, registra cada etapa e mantém você informado.",
  },
  {
    title: "Entrega documentada",
    text: "ART, relatórios, laudos e o apoio até a aprovação na prefeitura e no Corpo de Bombeiros, quando for o caso.",
  },
];

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-block text-sm font-semibold uppercase tracking-widest ${
        dark ? "text-[var(--brand-primary)]" : "text-amber-600"
      }`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  dark = false,
  center = true,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-3xl mb-14`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-3 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-lg ${dark ? "text-white/70" : "text-slate-600"}`}>{text}</p>
      )}
    </div>
  );
}

/** Topo das páginas internas, com foto de fundo. */
export function PageHero({
  eyebrow,
  title,
  highlight,
  text,
  image,
  imagePosition = "center",
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  text: string;
  image: string;
  imagePosition?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: imagePosition }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/80 to-slate-900/30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 bg-[var(--brand-primary)]/10 border border-[var(--brand-primary)]/30">
            <span className="w-2 h-2 rounded-full bg-[var(--brand-primary)]" />
            <span className="text-sm font-medium text-[var(--brand-primary)]">{eyebrow}</span>
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
            {title}
            {highlight && <span className="text-[var(--brand-primary)]"> {highlight}</span>}
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-white/80 max-w-2xl">{text}</p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function PrimaryButton({
  href,
  children,
  external = true,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const cls =
    "inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[var(--brand-primary)] text-slate-900 font-bold hover:brightness-110 transition";
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      <MessageCircle size={20} />
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
      <ArrowRight size={18} />
    </Link>
  );
}

export function SecondaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-white/30 bg-white/5 text-white font-semibold hover:bg-white/15 transition"
    >
      {children}
      <ArrowRight size={18} />
    </Link>
  );
}

/** Faixa amarela com os números da AMG. */
export function NumbersStrip() {
  return (
    <section className="bg-[var(--brand-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {NUMBERS.map((n) => (
          <div key={n.label}>
            <div className="text-3xl md:text-4xl font-extrabold text-slate-900">{n.value}</div>
            <div className="mt-1 text-sm font-medium text-slate-800">{n.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Cartões dos serviços principais, com foto e link para a página de cada um. */
export function ServiceCards() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {SERVICES.map((s) => (
        <Link
          key={s.id}
          href={s.href}
          className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition"
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
            <Image
              src={s.image}
              alt={s.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <h3 className="text-xl font-bold text-slate-900">{s.title}</h3>
            <p className="mt-3 text-slate-600">{s.short}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              {s.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-amber-500" />
                  {b}
                </li>
              ))}
            </ul>
            <span className="mt-auto pt-6 inline-flex items-center gap-2 font-semibold text-slate-900 group-hover:text-amber-600">
              Conhecer o serviço
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
      <Link
        href="/especialidades"
        className="group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-slate-900 p-7 min-h-[320px] text-white"
      >
        <Image
          src="/images/lp/bg/planta-azul.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover opacity-30 transition duration-500 group-hover:scale-105"
        />
        <div className="relative">
          <h3 className="text-xl font-bold">Projetos, administração de obras e projetos especiais</h3>
          <p className="mt-3 text-white/75">
            Projetos completos com aprovação, gestão da obra do início ao fim, caldeiras e soluções sob medida.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[var(--brand-primary)]">
            Ver todas as especialidades
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </div>
  );
}

/** Etapas de trabalho, numeradas. */
export function ProcessSteps({ dark = false }: { dark?: boolean }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {PROCESS.map((p, i) => (
        <div
          key={p.title}
          className={`relative rounded-3xl p-7 ${
            dark ? "bg-white/5 border border-white/10" : "bg-white border border-slate-200 shadow-sm"
          }`}
        >
          <div className="text-5xl font-extrabold text-[var(--brand-primary)]">{String(i + 1).padStart(2, "0")}</div>
          <h3 className={`mt-4 text-lg font-bold ${dark ? "text-white" : "text-slate-900"}`}>{p.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/70" : "text-slate-600"}`}>{p.text}</p>
        </div>
      ))}
    </div>
  );
}

/** Faixa final com foto, chamada e botão de WhatsApp. */
export function FinalCta({
  title,
  text,
  image = "/images/lp/bg/engenheiros-obra.jpg",
  whatsappText,
  label = "Falar com um engenheiro",
}: {
  title: string;
  text: string;
  image?: string;
  whatsappText: string;
  label?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-slate-900">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/40" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">{title}</h2>
          <p className="mt-5 text-lg text-white/80">{text}</p>
          <div className="mt-8 flex flex-col items-start gap-4">
            <PrimaryButton href={siteWhatsapp(whatsappText)}>{label}</PrimaryButton>
            <div className="[&>p]:justify-start">
              <CtaReassurance />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Endereço",
    value: "Av. Martin Luther, 111, sala 405\nVictor Konder, Blumenau (SC)\nCEP 89030-012",
    href: "https://www.google.com/maps/search/?api=1&query=Av.+Martin+Luther,+111,+Blumenau,+SC",
  },
  {
    icon: Phone,
    label: "Telefone e WhatsApp",
    value: "(47) 99970-0333",
    href: "tel:+554799700333",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "amg@amgengenharia.eng.br",
    href: "mailto:amg@amgengenharia.eng.br",
  },
  {
    icon: Clock,
    label: "Horário",
    value: "Segunda a sexta, das 8h às 18h",
    href: null,
  },
] as const;

export function ContactList({ dark = true }: { dark?: boolean }) {
  return (
    <ul className="space-y-5">
      {CONTACT_INFO.map((item) => {
        const body = (
          <>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary)]/15">
              <item.icon size={20} className="text-[var(--brand-primary)]" />
            </span>
            <span>
              <span className={`block font-semibold ${dark ? "text-white" : "text-slate-900"}`}>{item.label}</span>
              <span className={`block text-sm whitespace-pre-line ${dark ? "text-white/70" : "text-slate-600"}`}>
                {item.value}
              </span>
            </span>
          </>
        );
        return (
          <li key={item.label}>
            {item.href ? (
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-start gap-4 hover:opacity-90"
              >
                {body}
              </a>
            ) : (
              <div className="flex items-start gap-4">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
