"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { VZLogo } from "./VZLogo";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 3.36-2.47V9.68a5.68 5.68 0 0 0-.77-.05 5.68 5.68 0 0 0-5.68 5.68A5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.24-1.48Z" />
    </svg>
  );
}

const redes = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/consultoriajuridicavz?knvt=MXdhZ3BpMjQ4MTZiaA%3D%3D&utm_source=qr",
    icon: InstagramIcon,
    hover: "hover:text-pink-400 hover:border-pink-400/40 hover:bg-pink-400/10",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/152LuLokcte/?mibextid=wwXIfr",
    icon: FacebookIcon,
    hover: "hover:text-blue-400 hover:border-blue-400/40 hover:bg-blue-400/10",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@consultoriajuridi18?_r=1&_t=ZS-9BvxeF46aFo",
    icon: TikTokIcon,
    hover: "hover:text-cyan-300 hover:border-cyan-300/40 hover:bg-cyan-300/10",
  },
];

const navegacion = [
  { name: "Inicio", href: "#inicio" },
  { name: "Servicios", href: "#servicios" },
  { name: "Metodología", href: "#metodologia" },
  { name: "Nosotros", href: "#nosotros" },
  { name: "Contacto", href: "#contacto" },
];

const servicios = [
  "Derecho inmobiliario, corporativo y civil",
  "Asesoría al directorio en registros",
  "Normativa municipal, departamental y nacional vigente",
  "Personerías jurídicas",
  "Estatutos y reglamentos internos",
  "Actas y libro de actas",
];

export default function Footer() {
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#04060d]/80 backdrop-blur-md">
      {/* Línea de luz superior */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
      {/* Resplandor */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[40rem] h-80 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bloque CTA */}

        {/* Columnas */}
        <div className="grid gap-12 py-14 sm:py-16 md:grid-cols-12">
          {/* Marca */}
          <div className="md:col-span-5">
            <a href="#inicio" className="inline-flex items-center gap-3 group">
              <VZLogo className="w-14 h-14 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105" />
              <span className="flex flex-col leading-none">
                <span className="font-extrabold text-xl tracking-tight text-white">
                  CONSULTORA{" "}
                  <span className="bg-gradient-to-r from-slate-100 via-cyan-300 to-slate-300 bg-clip-text text-transparent">
                    VZ
                  </span>
                </span>
                <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
                  Consultorio Jurídico Integral
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Asesoría jurídica especializada para edificios, condominios y
              copropietarios: personería jurídica, reglamentos, asambleas y
              respaldo legal integral.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {redes.map(({ name, href, icon: Icon, hover }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className={`grid place-items-center w-11 h-11 rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 ${hover}`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navegación */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 mb-5">
              Navegación
            </h3>
            <ul className="space-y-3">
              {navegacion.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    <span className="h-px w-0 bg-cyan-400 transition-all duration-300 group-hover:w-4 group-hover:mr-2" />
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Servicios */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 mb-5">
              Servicios
            </h3>
            <ul className="space-y-3">
              {servicios.map((s) => (
                <li key={s}>
                  <a
                    href="#servicios"
                    className="group inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70 group-hover:bg-cyan-300 group-hover:shadow-[0_0_8px_2px_rgba(34,211,238,0.5)] transition-all" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 py-6 border-t border-white/10 text-xs sm:text-sm text-slate-500">
          <p className="text-center sm:text-left">
            © {year} Consultora Jurídica Integral VZ. Todos los derechos
            reservados.
          </p>
          <a
            href="#inicio"
            className="group inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            Volver arriba
            <span className="grid place-items-center w-8 h-8 rounded-full border border-white/10 bg-white/5 transition-transform group-hover:-translate-y-1">
              <ArrowUp className="w-4 h-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
