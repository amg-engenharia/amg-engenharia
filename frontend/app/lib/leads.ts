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

/**
 * De onde a pessoa chegou quando o link não traz UTMs (visita que não veio de anúncio).
 * Guardado na primeira página da visita, para não virar "direto" ao navegar pelo site.
 */
function originFromReferrer(): { source: string; medium: string } {
  const ref = document.referrer;
  let host = "";
  try {
    host = ref ? new URL(ref).hostname.replace(/^www\./, "") : "";
  } catch {
    host = "";
  }
  if (!host || host === window.location.hostname.replace(/^www\./, "")) {
    return { source: "direto", medium: "nenhum" };
  }
  const known: [RegExp, string, string][] = [
    [/(^|\.)google\./, "google", "organico"],
    [/(^|\.)bing\.com$/, "bing", "organico"],
    [/(^|\.)yahoo\./, "yahoo", "organico"],
    [/(^|\.)duckduckgo\.com$/, "duckduckgo", "organico"],
    [/(^|\.)instagram\.com$/, "instagram", "social"],
    [/(^|\.)(facebook\.com|fb\.com)$/, "facebook", "social"],
    [/(^|\.)(linkedin\.com|lnkd\.in)$/, "linkedin", "social"],
    [/(^|\.)(whatsapp\.com|wa\.me)$/, "whatsapp", "social"],
    [/(^|\.)youtube\.com$/, "youtube", "social"],
  ];
  for (const [re, source, medium] of known) {
    if (re.test(host)) return { source, medium };
  }
  return { source: host, medium: "referencia" };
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

  // Sem UTMs: registra a origem pela página anterior (Google orgânico, Instagram, direto...).
  if (!sessionStorage.getItem("origem_source")) {
    const origin = out.gclid
      ? { source: "google", medium: "cpc" }
      : originFromReferrer();
    sessionStorage.setItem("origem_source", origin.source);
    sessionStorage.setItem("origem_medium", origin.medium);
  }
  if (!out.utm_source) {
    out.utm_source = sessionStorage.getItem("origem_source") ?? "";
    out.utm_medium = out.utm_medium || (sessionStorage.getItem("origem_medium") ?? "");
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
