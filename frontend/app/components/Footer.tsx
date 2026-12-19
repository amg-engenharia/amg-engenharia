"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { InstagramIcon, LinkedinIcon, FacebookIcon } from "./SocialIcons";

const quickLinks = [
  { label: "Início", href: "/" },
  { label: "A AMG", href: "/a-amg" },
  { label: "Especialidades", href: "/especialidades" },
  { label: "Soluções Inteligentes", href: "/solucoes" },
  { label: "Contato", href: "/contato" },
];

const services = [
  { label: "Construção e ampliação de galpões", href: "/construcao-e-ampliacao" },
  { label: "Infraestrutura industrial", href: "/infraestrutura-industrial" },
  { label: "PPCI e sistema preventivo", href: "/ppci" },
  { label: "Laudos e ensaios técnicos", href: "/laudos-e-ensaios" },
  { label: "Qualificação térmica", href: "/qualificacao-termica" },
  { label: "Projetos e administração de obras", href: "/especialidades" },
];

const socialLinks = [
  {
    icon: InstagramIcon,
    label: "Instagram",
    href: "https://www.instagram.com/amgsolucoesemengenharia/",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/amg-solu%C3%A7%C3%B5es-em-engenharia/",
  },
  {
    icon: FacebookIcon,
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100078754160251",
  },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--slate-900)" }}>
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="/logo-amg.svg"
                alt="AMG Engenharia"
                width={140}
                height={50}
                className="h-12 w-auto brightness-0 invert"
                style={{ width: "auto", height: "auto" }}
              />
            </Link>
            <p className="text-[var(--slate-400)] text-sm mb-6 leading-relaxed">
              Engenharia civil industrial em Blumenau (SC): galpões,
              infraestrutura industrial, PPCI, laudos e qualificação térmica.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                  style={{ backgroundColor: "var(--slate-800)" }}
                  aria-label={social.label}
                >
                  <social.icon
                    size={18}
                    style={{ color: "var(--slate-400)" }}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-semibold mb-5 text-sm uppercase tracking-wider"
              style={{ color: "var(--text-white)" }}
            >
              Links Rápidos
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-[var(--slate-400)] hover:text-[var(--brand-primary)] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="font-semibold mb-5 text-sm uppercase tracking-wider"
              style={{ color: "var(--text-white)" }}
            >
              Serviços
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    className="text-[var(--slate-400)] hover:text-[var(--brand-primary)] transition-colors text-sm"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4
              className="font-semibold mb-5 text-sm uppercase tracking-wider"
              style={{ color: "var(--text-white)" }}
            >
              Contato
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0"
                  style={{ color: "var(--brand-primary)" }}
                />
                <span className="text-[var(--slate-400)] text-sm">
                  Av. Martin Luther, 111 – Sala 405
                  <br />
                  Blumenau, SC
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  size={18}
                  className="shrink-0"
                  style={{ color: "var(--brand-primary)" }}
                />
                <a
                  href="tel:+554799700333"
                  className="text-[var(--slate-400)] hover:text-[var(--brand-primary)] transition-colors text-sm"
                >
                  (47) 9 9970-0333
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="shrink-0"
                  style={{ color: "var(--brand-primary)" }}
                />
                <a
                  href="mailto:amg@amgengenharia.eng.br"
                  className="text-[var(--slate-400)] hover:text-[var(--brand-primary)] transition-colors text-sm"
                >
                  amg@amgengenharia.eng.br
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock
                  size={18}
                  className="shrink-0"
                  style={{ color: "var(--brand-primary)" }}
                />
                <span className="text-[var(--slate-400)] text-sm">
                  Seg a Sex: 08h às 18h
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          backgroundColor: "var(--slate-950)",
          borderTop: "1px solid var(--slate-800)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[var(--slate-500)] text-sm text-center md:text-left">
              © {new Date().getFullYear()} AMG Engenharia. Todos os direitos
              reservados.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="text-[var(--slate-500)] hover:text-[var(--slate-400)] text-sm transition-colors"
              >
                Política de Privacidade
              </Link>
              <Link
                href="/"
                className="text-[var(--slate-500)] hover:text-[var(--slate-400)] text-sm transition-colors"
              >
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
