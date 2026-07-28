"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { LogOut, Search } from "lucide-react";
import AuthGuard from "../components/AuthGuard";
import { logout } from "../lib/auth";
import { sitePages, type SitePage } from "./pages-data";
import PageCard from "./PageCard";

const FILTERS: { value: SitePage["category"]; label: string }[] = [
  { value: "landing", label: "Landing Pages" },
  { value: "institucional", label: "Institucional" },
];

export default function PainelPage() {
  return (
    <AuthGuard>{(user) => <PainelContent userName={user.name} />}</AuthGuard>
  );
}

function PainelContent({ userName }: { userName: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SitePage["category"]>("landing");

  const counts = useMemo(
    () => ({
      landing: sitePages.filter((p) => p.category === "landing").length,
      institucional: sitePages.filter((p) => p.category === "institucional")
        .length,
    }),
    []
  );

  const visiblePages = useMemo(
    () =>
      sitePages
        .filter((p) => p.category === category)
        .filter((p) => matchesQuery(p.title, p.description, query)),
    [category, query]
  );

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-[var(--slate-900)]">
      {/* Header */}
      <header
        className="sticky top-0 z-20 backdrop-blur-md bg-[var(--slate-900)]/85 border-b"
        style={{ borderColor: "var(--slate-600)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-amg.svg"
              alt="AMG Engenharia"
              width={36}
              height={36}
              className="h-9 w-auto"
            />
            <div>
              <h1 className="font-bold text-[var(--text-white)] leading-tight">
                Painel de Controle
              </h1>
              <p className="text-xs text-[var(--slate-400)]">
                Olá, {userName}
              </p>
            </div>
          </div>

          <motion.button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-medium px-3.5 py-2 rounded-lg border text-[var(--slate-400)] hover:text-[var(--text-white)] transition-colors"
            style={{ borderColor: "var(--slate-600)" }}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Sair</span>
          </motion.button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-[var(--text-white)] mb-8"
        >
          Páginas do site
        </motion.h2>

        {/* Filter + search */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-6">
            {FILTERS.map((f) => {
              const active = category === f.value;
              return (
                <button
                  key={f.value}
                  onClick={() => setCategory(f.value)}
                  className="relative pb-2 text-sm font-medium transition-colors"
                  style={{
                    color: active ? "var(--text-white)" : "var(--slate-400)",
                  }}
                >
                  {f.label}
                  <span className="ml-1.5 text-xs text-[var(--slate-500)]">
                    {counts[f.value]}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="filter-underline"
                      className="absolute left-0 right-0 -bottom-px h-0.5 rounded-full"
                      style={{ backgroundColor: "var(--brand-primary)" }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--slate-400)]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar página..."
              className="w-full rounded-lg border bg-transparent pl-9 pr-4 py-2 text-sm text-[var(--text-white)] placeholder:text-[var(--slate-500)] outline-none focus:border-[var(--brand-primary)] transition-colors"
              style={{ borderColor: "var(--slate-600)" }}
            />
          </div>
        </div>

        <div
          className="h-px mb-8"
          style={{ backgroundColor: "var(--slate-600)", opacity: 0.4 }}
        />

        <AnimatePresence mode="wait">
          {visiblePages.length > 0 ? (
            <motion.div
              key={category}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {visiblePages.map((page, i) => (
                <PageCard key={page.route} page={page} index={i} />
              ))}
            </motion.div>
          ) : (
            <p className="text-center text-[var(--slate-400)] py-16">
              Nenhuma página encontrada para “{query}”.
            </p>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function matchesQuery(title: string, description: string, query: string) {
  if (!query.trim()) return true;
  const q = query.trim().toLowerCase();
  return title.toLowerCase().includes(q) || description.toLowerCase().includes(q);
}
