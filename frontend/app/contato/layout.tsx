import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a AMG Soluções em Engenharia: WhatsApp (47) 99970-0333, amg@amgengenharia.eng.br, Av. Martin Luther, 111, Blumenau (SC). Retorno em até 1 dia útil.",
  alternates: { canonical: "/contato" },
};

export default function ContatoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
