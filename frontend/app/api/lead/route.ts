// Recebe os formulários do site e repassa para o script da AMG
// (Google Apps Script), que grava na planilha de leads e envia o e-mail.
// Variáveis de ambiente (configurar na Vercel):
//   LEADS_WEBHOOK_URL   = URL do app da web do Apps Script
//   LEADS_WEBHOOK_TOKEN = senha combinada com o script

const MAX = 2000;

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Campo escondido: robôs preenchem, pessoas não.
  if (clean(body.website)) {
    return Response.json({ ok: true });
  }

  const lead = {
    nome: clean(body.nome),
    empresa: clean(body.empresa),
    telefone: clean(body.telefone, 40),
    email: clean(body.email),
    assunto: clean(body.assunto),
    mensagem: clean(body.mensagem, MAX),
    pagina: clean(body.pagina),
    ref: clean(body.ref, 20),
    utm_source: clean(body.utm_source),
    utm_medium: clean(body.utm_medium),
    utm_campaign: clean(body.utm_campaign),
    utm_term: clean(body.utm_term),
    gclid: clean(body.gclid),
  };

  if (!lead.nome || (!lead.telefone && !lead.email)) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const url = process.env.LEADS_WEBHOOK_URL;
  const token = process.env.LEADS_WEBHOOK_TOKEN;
  if (!url || !token) {
    console.error("LEADS_WEBHOOK_URL ou LEADS_WEBHOOK_TOKEN não configurados");
    return Response.json({ ok: false, error: "not_configured" }, { status: 500 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token, ...lead }),
      redirect: "follow",
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      console.error("Falha no script de leads", res.status, data);
      return Response.json({ ok: false, error: "webhook_failed" }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Erro ao enviar lead", error);
    return Response.json({ ok: false, error: "webhook_error" }, { status: 502 });
  }
}
