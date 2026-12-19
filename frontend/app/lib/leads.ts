"use client";

export type LeadInput = {
  nome: string;
  empresa?: string;
  telefone?: string;
  email?: string;
  assunto?: string;
  mensagem?: string;
  website?: string; // campo escondido anti-robô
  ref: string;
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function trackingParams() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "gclid"];
  const out: Record<string, string> = {};
  for (const key of keys) {
    const value = params.get(key) ?? sessionStorage.getItem(key) ?? "";
    if (params.get(key)) sessionStorage.setItem(key, value);
    if (value) out[key] = value;
  }
  return out;
}

/** Envia o lead. Em caso de sucesso, avisa o Tag Manager (evento form_enviado). */
export async function submitLead(input: LeadInput): Promise<boolean> {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...input,
        pagina: window.location.pathname,
        ...trackingParams(),
      }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "form_enviado", pagina: window.location.pathname, ref: input.ref });
      return true;
    }
  } catch {
    // cai no retorno false
  }
  return false;
}

/** Guarda as UTMs da primeira página visitada para usar no envio. */
export function rememberTracking() {
  trackingParams();
}
