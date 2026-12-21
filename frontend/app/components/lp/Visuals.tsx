import Image from "next/image";

const BASE = "/images/lp/bg/";

/**
 * Foto de fundo para uma seção. A seção precisa ter `relative overflow-hidden`
 * e o conteúdo precisa ficar acima (`relative`).
 * - tone "dark": foto em preto e branco, translúcida, para seções escuras.
 * - tone "light": foto bem suave, para seções claras.
 */
export function SectionBg({
  src,
  tone = "dark",
  position = "center",
}: {
  src: string;
  tone?: "dark" | "light" | "brand";
  position?: string;
}) {
  const imgClass = {
    dark: "object-cover grayscale opacity-25",
    light: "object-cover grayscale opacity-[0.12]",
    brand: "object-cover grayscale opacity-20 mix-blend-multiply",
  }[tone];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Image
        src={BASE + src}
        alt=""
        fill
        sizes="100vw"
        className={imgClass}
        style={{ objectPosition: position }}
      />
      {tone === "dark" && (
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/40 to-slate-900/80" />
      )}
    </div>
  );
}

/**
 * Faixa de imagem em largura total entre seções, com frase de impacto e botão.
 */
export function ImageBand({
  src,
  alt,
  eyebrow,
  title,
  text,
  ctaLabel,
  ctaHref,
  position = "center",
}: {
  src: string;
  alt: string;
  eyebrow?: string;
  title: string;
  text?: string;
  ctaLabel?: string;
  ctaHref?: string;
  position?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-slate-900">
      <Image
        src={BASE + src}
        alt={alt}
        fill
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/75 to-slate-900/20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-2xl">
          {eyebrow && (
            <span className="inline-block mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
              {eyebrow}
            </span>
          )}
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            {title}
          </h2>
          {text && (
            <p className="mt-5 text-lg text-white/80 leading-relaxed">{text}</p>
          )}
          {ctaLabel && ctaHref && (
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[var(--brand-primary)] text-slate-900 font-bold hover:brightness-110 transition"
            >
              {ctaLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Mosaico de fotos com legenda. Fotos em preto e branco que ganham cor ao passar o mouse.
 */
export function PhotoMosaic({
  items,
  className = "",
}: {
  items: { src: string; alt: string; label: string }[];
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}
    >
      {items.map((item) => (
        <figure
          key={item.src}
          className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-900 shadow-md"
        >
          <Image
            src={BASE + item.src}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover grayscale transition duration-500 group-hover:grayscale-0 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/10 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm md:text-base font-semibold text-white">
            <span className="block h-1 w-8 mb-2 rounded bg-[var(--brand-primary)]" />
            {item.label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
