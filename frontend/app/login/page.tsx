"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { login, isAuthenticated, type AuthUser } from "../lib/auth";

const USERS: { username: AuthUser["username"]; name: string }[] = [
  { username: "ana", name: "Ana" },
  { username: "anthony", name: "Anthony" },
];

export default function LoginPage() {
  const router = useRouter();
  const [selectedUser, setSelectedUser] = useState<
    AuthUser["username"] | null
  >(null);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/painel");
    }
  }, [router]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!selectedUser) {
      setError("Selecione um usuário para continuar.");
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const user = login(selectedUser, password);
      if (!user) {
        setError("Senha incorreta. Tente novamente.");
        setSubmitting(false);
        return;
      }
      const params = new URLSearchParams(window.location.search);
      router.push(params.get("redirect") || "/painel");
    }, 350);
  }

  return (
    <div className="min-h-screen flex bg-[var(--slate-900)]">
      {/* Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[var(--slate-900)] items-center justify-center">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,_var(--brand-primary)_0%,_transparent_45%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,_var(--brand-primary)_0%,_transparent_40%)]" />
        </div>
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(var(--slate-400) 1px, transparent 1px), linear-gradient(90deg, var(--slate-400) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <motion.div
          className="relative z-10 max-w-md px-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/logo-amg.svg"
            alt="AMG Engenharia"
            width={96}
            height={96}
            className="h-20 w-auto mx-auto mb-8"
          />
          <h1 className="text-3xl font-bold text-[var(--text-white)] mb-4">
            Painel de Controle
          </h1>
          <p className="text-[var(--slate-400)] leading-relaxed">
            Acesso restrito à equipe AMG para acompanhamento das páginas
            institucionais e landing pages do site.
          </p>
          <div className="flex items-center justify-center gap-2 mt-8 text-sm text-[var(--slate-400)]">
            <ShieldCheck size={16} style={{ color: "var(--brand-primary)" }} />
            <span>Ambiente interno e confidencial</span>
          </div>
        </motion.div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 sm:px-10">
        <motion.div
          className="w-full max-w-sm"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col items-center lg:hidden mb-10">
            <Image
              src="/logo-amg.svg"
              alt="AMG Engenharia"
              width={64}
              height={64}
              className="h-14 w-auto mb-4"
            />
          </div>

          <h2 className="text-2xl font-bold text-[var(--text-white)] mb-2">
            Entrar no painel
          </h2>
          <p className="text-[var(--slate-400)] text-sm mb-8">
            Selecione seu usuário e informe a senha de acesso.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* User select */}
            <div>
              <label className="block text-sm font-medium text-[var(--slate-400)] mb-2">
                Usuário
              </label>
              <div className="grid grid-cols-2 gap-3">
                {USERS.map((u) => {
                  const active = selectedUser === u.username;
                  return (
                    <motion.button
                      key={u.username}
                      type="button"
                      onClick={() => {
                        setSelectedUser(u.username);
                        setError("");
                      }}
                      className="flex items-center gap-2 justify-center rounded-lg border px-4 py-3 font-medium transition-colors"
                      style={{
                        borderColor: active
                          ? "var(--brand-primary)"
                          : "var(--slate-600)",
                        backgroundColor: active
                          ? "var(--brand-primary-light)"
                          : "transparent",
                        color: active
                          ? "var(--brand-primary)"
                          : "var(--slate-400)",
                      }}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <UserRound size={18} />
                      {u.name}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-[var(--slate-400)] mb-2"
              >
                Senha
              </label>
              <div
                className="flex items-center rounded-lg border px-4 focus-within:border-[var(--brand-primary)] transition-colors"
                style={{ borderColor: "var(--slate-600)" }}
              >
                <Lock size={18} className="text-[var(--slate-400)] shrink-0" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Digite sua senha"
                  autoComplete="current-password"
                  className="w-full bg-transparent px-3 py-3 text-[var(--text-white)] placeholder:text-[var(--slate-500)] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-[var(--slate-400)] hover:text-[var(--text-white)] transition-colors shrink-0"
                  tabIndex={-1}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, x: 0 }}
                  animate={{
                    opacity: 1,
                    x: [0, -6, 6, -4, 4, 0],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm"
                  style={{
                    backgroundColor: "rgba(239, 68, 68, 0.1)",
                    color: "#f87171",
                  }}
                >
                  <AlertCircle size={16} className="shrink-0" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-lg disabled:opacity-70"
              style={{
                backgroundColor: "var(--brand-primary)",
                color: "var(--text-primary)",
              }}
              whileHover={{ scale: submitting ? 1 : 1.01 }}
              whileTap={{ scale: submitting ? 1 : 0.98 }}
            >
              {submitting ? (
                <span className="w-4 h-4 rounded-full border-2 border-[var(--slate-900)] border-t-transparent animate-spin" />
              ) : (
                <>
                  Entrar
                  <ArrowRight size={18} />
                </>
              )}
            </motion.button>
          </form>

          <p className="text-center text-xs text-[var(--slate-500)] mt-8">
            Acesso interno · AMG Soluções em Engenharia
          </p>
        </motion.div>
      </div>
    </div>
  );
}
