"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import type { SitePage } from "./pages-data";

const PREVIEW_WIDTH = 1440;
const PREVIEW_HEIGHT = 900;

export default function PageCard({
  page,
  index,
}: {
  page: SitePage;
  index: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.2);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      setScale(el.clientWidth / PREVIEW_WIDTH);
    };
    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function openInNewTab() {
    window.open(page.route, "_blank", "noopener,noreferrer");
  }

  return (
    <motion.button
      type="button"
      onClick={openInNewTab}
      className="group text-left rounded-2xl border overflow-hidden bg-[var(--slate-900)]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
      style={{ borderColor: "var(--slate-600)" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      whileHover={{ y: -4 }}
    >
      {/* Live preview */}
      <div
        ref={containerRef}
        className="relative overflow-hidden bg-[var(--slate-800)]"
        style={{ aspectRatio: `${PREVIEW_WIDTH} / ${PREVIEW_HEIGHT}` }}
      >
        <div
          className="absolute top-0 left-0 origin-top-left pointer-events-none"
          style={{
            width: PREVIEW_WIDTH,
            height: PREVIEW_HEIGHT,
            transform: `scale(${scale})`,
          }}
        >
          <iframe
            src={page.route}
            title={`Pré-visualização: ${page.title}`}
            loading="lazy"
            tabIndex={-1}
            style={{
              width: PREVIEW_WIDTH,
              height: PREVIEW_HEIGHT,
              border: "none",
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--slate-900)]/0 group-hover:bg-[var(--slate-900)]/60 transition-colors duration-300">
          <div className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 rounded-full px-4 py-2 font-medium text-sm bg-[var(--brand-primary)] text-[var(--text-primary)]">
            <ExternalLink size={16} />
            Abrir em nova aba
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-baseline justify-between gap-3 mb-1">
          <h3 className="font-semibold text-[var(--text-white)]">
            {page.title}
          </h3>
          <code className="shrink-0 text-xs text-[var(--slate-500)]">
            {page.route}
          </code>
        </div>
        <p className="text-sm text-[var(--slate-400)] leading-relaxed line-clamp-1">
          {page.description}
        </p>
      </div>
    </motion.button>
  );
}
