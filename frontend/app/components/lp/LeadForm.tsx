"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send, PhoneCall, Lock } from "lucide-react";
import { rememberTracking, submitLead } from "@/app/lib/leads";
import { whatsappHref } from "./Conversion";

type Status = "idle" | "sending" | "sent" | "error";

/** Formulário curto de contato. Grava na planilha de leads e avisa por e-mail. */
export function LeadForm({
  refCode,
  assunto,
  messagePlaceholder = "Conte em poucas palavras o que você precisa (opcional)",
}: {
  refCode: string;
  assunto: string;
  messagePlaceholder?: string;
}) {
  const [form, setForm] = useState({ nome: "", empresa: "", telefone: "", email: "", mensagem: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => rememberTracking(), []);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const ok = await submitLead({ ...form, assunto, ref: refCode });
    setStatus(ok ? "sent" : "error");
  };

  const input =
    "w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20";

  if (status === "sent") {
    return (
      <div className="rounded-3xl bg-white p-8 md:p-10 text-center shadow-xl">
        <CheckCircle2 size={56} className="mx-auto mb-4 text-green-500" />
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Recebemos o seu contato!</h3>
        <p className="text-slate-600 mb-6">Um engenheiro da AMG vai falar com você em até 1 dia útil.</p>
        <a
          href={whatsappHref("Olá! Acabei de enviar o formulário do site e quero adiantar a conversa", refCode)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 font-semibold text-white"
        >
          <MessageCircle size={20} />
          Adiantar pelo WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 md:p-8 shadow-xl space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <input required className={input} placeholder="Seu nome *" value={form.nome} onChange={set("nome")} autoComplete="name" />
        <input className={input} placeholder="Empresa" value={form.empresa} onChange={set("empresa")} autoComplete="organization" />
        <input
          required
          type="tel"
          className={input}
          placeholder="WhatsApp com DDD *"
          value={form.telefone}
          onChange={set("telefone")}
          autoComplete="tel"
        />
        <input type="email" className={input} placeholder="E-mail" value={form.email} onChange={set("email")} autoComplete="email" />
      </div>
      <textarea rows={3} className={input} placeholder={messagePlaceholder} value={form.mensagem} onChange={set("mensagem")} />
      {/* Campo escondido anti-robô */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        value={form.website}
        onChange={set("website")}
        name="website"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--brand-primary)] px-6 py-4 font-bold text-slate-900 shadow-lg shadow-[var(--brand-primary)]/25 hover:brightness-110 transition disabled:opacity-60"
      >
        {status === "sending" ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
        {status === "sending" ? "Enviando..." : "Quero que um engenheiro me chame"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-600 text-center">
          Não conseguimos enviar agora.{" "}
          <a className="underline font-semibold" href={whatsappHref("Olá! Tentei enviar o formulário do site", refCode)} target="_blank" rel="noopener noreferrer">
            Fale com a gente pelo WhatsApp
          </a>
          .
        </p>
      )}
      <p className="flex items-center justify-center gap-1.5 text-xs text-slate-500 text-center">
        <Lock size={12} />
        Seus dados são usados só para este contato. Sem spam.
      </p>
    </form>
  );
}

/** Seção com chamada + formulário, para o fim das landing pages. */
export function LeadFormSection({
  refCode,
  assunto,
  title,
  text,
  bullets,
}: {
  refCode: string;
  assunto: string;
  title: string;
  text: string;
  bullets: string[];
}) {
  return (
    <section id="contato" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(240,196,45,0.12),transparent_45%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--brand-primary)]/10 border border-[var(--brand-primary)]/30 text-[var(--brand-primary)] text-sm font-medium mb-5">
            <PhoneCall size={16} />
            Prefere que a gente chame você?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">{title}</h2>
          <p className="mt-5 text-lg text-white/75">{text}</p>
          <ul className="mt-8 space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-white/85">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[var(--brand-primary)]" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <LeadForm refCode={refCode} assunto={assunto} />
      </div>
    </section>
  );
}
