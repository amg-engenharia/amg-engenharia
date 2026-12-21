"use client";

import { useEffect, useState } from "react";
import {
  MessageCircle,
  ShieldCheck,
  FileCheck2,
  UserCheck,
  ClipboardList,
  Camera,
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const WHATSAPP_NUMBER = "554799700333";

export function whatsappHref(text: string, ref: string) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    `${text} (ref. ${ref})`
  )}`;
}

/** Frase de segurança logo abaixo de um botão de contato. */
export function CtaReassurance({ dark = true }: { dark?: boolean }) {
  const color = dark ? "text-white/70" : "text-slate-600";
  return (
    <p className={`flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm ${color}`}>
      <span className="inline-flex items-center gap-1.5">
        <CheckCircle2 size={14} className="text-[var(--brand-primary)]" />
        Sem compromisso
      </span>
      <span className="inline-flex items-center gap-1.5">
        <CheckCircle2 size={14} className="text-[var(--brand-primary)]" />
        Fale direto com um engenheiro
      </span>
      <span className="inline-flex items-center gap-1.5">
        <CheckCircle2 size={14} className="text-[var(--brand-primary)]" />
        Retorno em até 1 dia útil
      </span>
    </p>
  );
}

/** Faixa de credibilidade com números da AMG. */
export function TrustBar() {
  const items = [
    { value: "+150", label: "empresas atendidas" },
    { value: "15+", label: "anos de experiência" },
    { value: "ART", label: "em todos os serviços" },
    { value: "Sul", label: "atendimento em SC, PR e RS" },
  ];
  return (
    <section className="bg-[var(--brand-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        {items.map((item) => (
          <div key={item.label}>
            <div className="text-2xl md:text-3xl font-extrabold text-slate-900">
              {item.value}
            </div>
            <div className="text-xs md:text-sm font-medium text-slate-800">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Botão flutuante de WhatsApp, visível depois que a pessoa começa a rolar. */
export function FloatingWhatsApp({ href }: { href: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a AMG pelo WhatsApp"
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white font-semibold shadow-xl shadow-black/20 transition-all duration-300 hover:scale-105 ${
        visible ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4"
      }`}
    >
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-white" />
      </span>
      <MessageCircle size={22} />
      <span className="hidden sm:inline">Fale com um engenheiro</span>
    </a>
  );
}

type Question = { label: string; options: string[] };

/**
 * Diagnóstico rápido: a pessoa responde 2 perguntas e abre o WhatsApp
 * com as respostas já escritas.
 */
export function QuickDiagnosis({
  title,
  subtitle,
  questions,
  intro,
  refCode,
}: {
  title: string;
  subtitle: string;
  questions: Question[];
  intro: string;
  refCode: string;
}) {
  const [answers, setAnswers] = useState<string[]>(questions.map(() => ""));
  const complete = answers.every(Boolean);
  const text = `${intro} ${questions
    .map((q, i) => `${q.label}: ${answers[i] || "-"}.`)
    .join(" ")}`;

  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(240,196,45,0.12),transparent_45%)]" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--brand-primary)]/10 border border-[var(--brand-primary)]/30 text-[var(--brand-primary)] text-sm font-medium mb-4">
            <Clock size={16} />
            Leva 30 segundos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
          <p className="mt-4 text-lg text-white/70">{subtitle}</p>
        </div>

        <div className="rounded-3xl bg-white/5 border border-white/10 p-6 md:p-10 backdrop-blur">
          {questions.map((q, qi) => (
            <fieldset key={q.label} className={qi > 0 ? "mt-8" : ""}>
              <legend className="mb-4 font-semibold text-white">
                {qi + 1}. {q.label}
              </legend>
              <div className="flex flex-wrap gap-3">
                {q.options.map((opt) => {
                  const active = answers[qi] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => prev.map((a, i) => (i === qi ? opt : a)))
                      }
                      className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition ${
                        active
                          ? "bg-[var(--brand-primary)] border-[var(--brand-primary)] text-slate-900"
                          : "bg-white/5 border-white/15 text-white/85 hover:border-[var(--brand-primary)]/60"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div className="mt-10 flex flex-col items-center gap-3">
            <a
              href={complete ? whatsappHref(text, refCode) : undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!complete}
              className={`inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition ${
                complete
                  ? "bg-[var(--brand-primary)] text-slate-900 hover:brightness-110 shadow-lg shadow-[var(--brand-primary)]/25"
                  : "bg-white/10 text-white/40 cursor-not-allowed"
              }`}
            >
              <MessageCircle size={20} />
              Receber orientação de um engenheiro
              <ArrowRight size={18} />
            </a>
            <p className="text-sm text-white/60">
              {complete
                ? "Suas respostas já vão escritas na mensagem do WhatsApp."
                : "Escolha uma opção em cada pergunta para continuar."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Compromissos da AMG: substitui depoimentos enquanto não há depoimentos reais. */
export function Commitments({ ctaHref, ctaLabel }: { ctaHref: string; ctaLabel: string }) {
  const items = [
    {
      icon: UserCheck,
      title: "Um engenheiro responsável do início ao fim",
      text: "Você fala sempre com quem conhece a sua obra, sem repasse entre fornecedores.",
    },
    {
      icon: ClipboardList,
      title: "Proposta com escopo e prazo por escrito",
      text: "Antes de começar, você sabe exatamente o que será feito, quando e por quanto.",
    },
    {
      icon: FileCheck2,
      title: "ART em todos os serviços",
      text: "Responsabilidade técnica registrada no CREA, pronta para auditorias e vistorias.",
    },
    {
      icon: Camera,
      title: "Relatório fotográfico e documentação",
      text: "Registro do antes, durante e depois, com toda a documentação técnica entregue.",
    },
  ];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] font-medium text-sm mb-4">
            <ShieldCheck size={16} />
            Compromissos AMG
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
            O que você pode esperar ao contratar a AMG
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-7 hover:border-[var(--brand-primary)]/50 hover:shadow-lg transition"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-[var(--brand-primary)]">
                <item.icon size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center gap-3">
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition"
          >
            <MessageCircle size={20} className="text-[var(--brand-primary)]" />
            {ctaLabel}
          </a>
          <CtaReassurance dark={false} />
        </div>
      </div>
    </section>
  );
}
