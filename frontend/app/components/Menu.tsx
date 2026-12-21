"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, Mail } from "lucide-react";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/a-amg", label: "A AMG" },
  { href: "/especialidades", label: "Especialidades" },
  { href: "/solucoes", label: "Soluções Inteligentes" },
  { href: "/contato", label: "Contato" },
];

export default function MenuComponent() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const whatsappUrl = (text: string) =>
    `https://api.whatsapp.com/send?phone=554799700333&text=${encodeURIComponent(
      `${text} (ref. SITE)`
    )}`;

  return (
    <div className="sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-[var(--slate-900)] text-[var(--text-white)] text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex flex-wrap justify-end items-center gap-4">
            <motion.a
              href="tel:+554799700333"
              className="flex items-center gap-1.5 hover:text-[var(--brand-primary)] transition-colors duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Phone size={14} />
              <span>(47) 9 9970-0333</span>
            </motion.a>
            <motion.a
              href="mailto:amg@amgengenharia.eng.br"
              className="flex items-center gap-1.5 hover:text-[var(--brand-primary)] transition-colors duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail size={14} />
              <span>amg@amgengenharia.eng.br</span>
            </motion.a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-(--bg-white) shadow-sm border-b border-(--border-muted)">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div>
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src="/logo-amg.svg"
                  alt="AMG Engenharia"
                  width={48}
                  height={48}
                  className="h-12 w-auto"
                />
              </Link>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <motion.div key={link.href} className="relative">
                    <Link
                      href={link.href}
                      className="relative text-sm font-medium py-5 px-2 group"
                      style={{
                        color: active
                          ? "var(--brand-primary)"
                          : "var(--text-secondary)",
                      }}
                    >
                      <motion.span
                        className="relative z-10 transition-colors duration-300 group-hover:text-[var(--brand-primary)]"
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2 }}
                      >
                        {link.label}
                      </motion.span>
                    </Link>

                    {/* Animated underline indicator - shows on active AND hover */}
                    <motion.span
                      className="absolute -bottom-0 left-2 right-2 h-0.5 rounded-full origin-left"
                      style={{ backgroundColor: "var(--brand-primary)" }}
                      initial={false}
                      animate={{
                        scaleX: active ? 1 : 0,
                        opacity: active ? 1 : 0,
                      }}
                      whileHover={{
                        scaleX: 1,
                        opacity: 1,
                        transition: { duration: 0.2 },
                      }}
                      transition={{
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </motion.div>
                );
              })}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <motion.a
                href={whatsappUrl("Gostaria de falar com a equipe AMG")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium px-5 py-2.5 rounded-lg"
                style={{
                  backgroundColor: "var(--brand-primary)",
                  color: "var(--text-primary)",
                }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 4px 20px rgba(240, 196, 45, 0.3)",
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                <Phone size={18} />
                Fale Conosco
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2"
              style={{
                color: "var(--text-secondary)",
              }}
              whileTap={{ scale: 0.9 }}
              whileHover={{ color: "var(--text-primary)" }}
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="lg:hidden border-t border-[var(--border-muted)] bg-(--bg-white)"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link, index) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{
                      delay: index * 0.05,
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 py-3 px-3 rounded-lg font-medium transition-colors duration-200"
                      style={{
                        color: active
                          ? "var(--brand-primary)"
                          : "var(--text-secondary)",
                        backgroundColor: active
                          ? "var(--brand-primary-light)"
                          : "transparent",
                        fontWeight: active ? 600 : 500,
                      }}
                    >
                      {active && (
                        <motion.span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: "var(--brand-primary)" }}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                      <span>{link.label}</span>
                    </Link>
                  </motion.div>
                );
              })}
              <motion.a
                href={whatsappUrl("Gostaria de falar com a equipe AMG")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 font-medium px-4 py-3 rounded-lg mt-4"
                style={{
                  backgroundColor: "var(--brand-primary)",
                  color: "var(--text-primary)",
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Phone size={18} />
                Fale Conosco
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
