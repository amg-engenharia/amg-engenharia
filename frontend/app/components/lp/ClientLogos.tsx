import Image from "next/image";

/** Clientes que autorizam o uso da logo (autorização na assinatura da proposta). */
const CLIENTES = [
  { file: "veolia.png", name: "Veolia", w: 520, h: 128 },
  { file: "dentsply-sirona.png", name: "Dentsply Sirona", w: 520, h: 145 },
  { file: "sesc.png", name: "Sesc", w: 401, h: 200 },
  { file: "descarpack.png", name: "Descarpack", w: 204, h: 200 },
  { file: "rodonaves.png", name: "Rodonaves Transportes", w: 228, h: 40 },
  { file: "cootravale.png", name: "Cootravale Transportes", w: 342, h: 64 },
  { file: "copa-e-cia.png", name: "Copa&Cia", w: 413, h: 89 },
  { file: "habitasul.png", name: "Habitasul", w: 520, h: 118 },
  { file: "grupo-ovd.png", name: "Grupo OVD", w: 149, h: 80 },
  { file: "hg-diesel.png", name: "HG Diesel", w: 183, h: 138 },
  { file: "bertoldi.png", name: "Bertoldi Mangueiras Hidráulicas", w: 520, h: 124 },
  { file: "roberti.png", name: "Roberti Estruturas Metálicas e Pré-moldados", w: 215, h: 200 },
  { file: "rossetto-martins.png", name: "Rossetto Martins Empreendimentos", w: 129, h: 200 },
  { file: "casa-sao-simeao.png", name: "Casa São Simeão", w: 208, h: 200 },
  { file: "passeto.png", name: "Passeto Transportes", w: 207, h: 200 },
];

function Logo({ file, name, w, h, hidden }: (typeof CLIENTES)[number] & { hidden?: boolean }) {
  return (
    <div className="flex h-14 w-32 shrink-0 items-center justify-center px-3 md:h-20 md:w-48 md:px-4">
      <Image
        src={`/images/clientes/${file}`}
        alt={hidden ? "" : name}
        aria-hidden={hidden}
        width={w}
        height={h}
        className="max-h-10 w-auto max-w-full object-contain grayscale opacity-75 transition duration-300 hover:grayscale-0 hover:opacity-100 md:max-h-14"
      />
    </div>
  );
}

/** Faixa "Empresas que já confiaram na AMG", com as logos passando devagar. */
export function ClientLogos({ title = "Empresas que já confiaram na AMG" }: { title?: string }) {
  return (
    <section className="bg-white py-10 md:py-12 border-b border-slate-100" aria-label={title}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          {title}
        </p>
      </div>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="logos-marquee flex w-max">
          {CLIENTES.map((c) => (
            <Logo key={c.file} {...c} />
          ))}
          {CLIENTES.map((c) => (
            <Logo key={`dup-${c.file}`} {...c} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
