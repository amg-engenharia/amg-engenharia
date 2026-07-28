"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "motion/react";
import {
  LogOut,
  Search,
  Building2,
  Rocket,
  LayoutGrid,
} from "lucide-react";
import AuthGuard from "../components/AuthGuard";
import { logout } from "../lib/auth";
import { sitePages } from "./pages-data";
import PageCard from "./PageCard";

export default function PainelPage() {
  return (
    <AuthGuard>{(user) => <PainelContent userName={user.name} />}</AuthGuard>
  );
}

function PainelContent({ userName }: { userName: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const institutionalPages = useMemo(
    () =>
      sitePages
        .filter((p) => p.category === "institucional")
        .filter((p) => matchesQuery(p.title, p.description, query)),
    [query]
  );

  const landingPages = useMemo(
    () =>
      sitePages
        .filter((p) => p.category === "landing")
        .filter((p) => matchesQuery(p.title, p.description, query)),
    [query]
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
        {/* Intro + stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p
            className="font-semibold text-sm uppercase tracking-wider mb-2"
            style={{ color: "var(--brand-primary)" }}
          >
            Visão geral do site
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-white)] mb-6 max-w-2xl">
            Acompanhe todas as páginas institucionais e landing pages em um
            só lugar
          </h2>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
            <StatCard
              icon={LayoutGrid}
              value={sitePages.length}
              label="Páginas"
            />
            <StatCard
              icon={Building2}
              value={sitePages.filter((p) => p.category === "institucional").length}
              label="Institucionais"
            />
            <StatCard
              icon={Rocket}
              value={sitePages.filter((p) => p.category === "landing").length}
              label="Landing pages"
            />
          </div>
        </motion.div>

        {/* Search */}
        <div className="relative max-w-md mb-12">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--slate-400)]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar página por nome..."
            className="w-full rounded-lg border bg-transparent pl-10 pr-4 py-2.5 text-sm text-[var(--text-white)] placeholder:text-[var(--slate-500)] outline-none focus:border-[var(--brand-primary)] transition-colors"
            style={{ borderColor: "var(--slate-600)" }}
          />
        </div>

        {/* Institutional */}
        <Section
          icon={Building2}
          title="Páginas Institucionais"
          description="Site principal da AMG — navegação padrão via menu."
          count={institutionalPages.length}
        >
          {institutionalPages.map((page, i) => (
            <PageCard key={page.route} page={page} index={i} />
          ))}
        </Section>

        {/* Landing pages */}
        <Section
          icon={Rocket}
          title="Landing Pages"
          description="Páginas de captação e campanhas, independentes do menu principal."
          count={landingPages.length}
          accent
        >
          {landingPages.map((page, i) => (
            <PageCard key={page.route} page={page} index={i} />
          ))}
        </Section>

        {institutionalPages.length === 0 && landingPages.length === 0 && (
          <p className="text-center text-[var(--slate-400)] py-16">
            Nenhuma página encontrada para “{query}”.
          </p>
        )}
      </main>
    </div>
  );
}

function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof LayoutGrid;
  value: number;
  label: string;
}) {
  return (
    <div
      className="rounded-xl border p-4"
      style={{ borderColor: "var(--slate-600)" }}
    >
      <Icon size={18} style={{ color: "var(--brand-primary)" }} />
      <div className="text-2xl font-bold text-[var(--text-white)] mt-2">
        {value}
      </div>
      <div className="text-xs text-[var(--slate-400)]">{label}</div>
    </div>
  );
}

function Section({
  icon: Icon,
  title,
  description,
  count,
  accent,
  children,
}: {
  icon: typeof LayoutGrid;
  title: string;
  description: string;
  count: number;
  accent?: boolean;
  children: React.ReactNode;
}) {
  if (count === 0) return null;

  return (
    <section className="mb-14">
      <div className="flex items-center gap-3 mb-1.5">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{
            backgroundColor: accent
              ? "var(--brand-primary-light)"
              : "rgba(148, 163, 184, 0.1)",
          }}
        >
          <Icon
            size={18}
            style={{
              color: accent ? "var(--brand-primary)" : "var(--slate-400)",
            }}
          />
        </div>
        <h3 className="text-lg font-bold text-[var(--text-white)]">
          {title}
        </h3>
        <span className="text-xs font-medium text-[var(--slate-500)]">
          {count}
        </span>
      </div>
      <p className="text-sm text-[var(--slate-400)] mb-5 ml-12">
        {description}
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {children}
      </div>
    </section>
  );
}

function matchesQuery(title: string, description: string, query: string) {
  if (!query.trim()) return true;
  const q = query.trim().toLowerCase();
  return title.toLowerCase().includes(q) || description.toLowerCase().includes(q);
}
