"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { VZLogo } from "./VZLogo";

const navLinks = [
  { name: "Inicio", href: "#inicio" },
  { name: "Servicios", href: "#servicios" },
  { name: "Metodología", href: "#metodologia" },
  { name: "Nosotros", href: "#nosotros" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("#inicio");

  // Barra de progreso de lectura
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  // Fondo al hacer scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Marca el link de la sección visible
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Menú móvil: bloquea scroll y cierra con Escape
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#060913]/80 backdrop-blur-xl border-b border-white/10 py-3"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
        {/* Logo */}
        <a
          href="#inicio"
          className="flex items-center gap-3 group shrink-0"
          aria-label="Consultora VZ, ir al inicio"
        >
          <span className="relative grid place-items-center">
            <span className="absolute inset-0 rounded-full bg-cyan-400/25 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <VZLogo
              className={`relative transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] ${
                scrolled ? "w-10 h-10" : "w-12 h-12"
              }`}
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white">
              CONSULTORA{" "}
              <span className="bg-gradient-to-r from-slate-100 via-cyan-300 to-slate-300 bg-clip-text text-transparent">
                VZ
              </span>
            </span>
            <span className="mt-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
              Consultorio Jurídico Integral
            </span>
          </span>
        </a>

        {/* Nav escritorio */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* CTA */}
        <a
          href="#contacto"
          className="hidden md:inline-flex group/cta items-center gap-2 pl-5 pr-2 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-slate-100 to-slate-300 text-slate-950 hover:from-cyan-300 hover:to-cyan-400 transition-all shadow-lg shadow-black/40 shrink-0"
        >
          Agendar Consulta
          <span className="grid place-items-center w-7 h-7 rounded-full bg-slate-950 text-white transition-transform group-hover/cta:rotate-45">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </a>

        {/* Botón móvil */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden relative w-11 h-11 grid place-items-center rounded-full bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 transition-colors"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileOpen ? "x" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Barra de progreso */}
      <motion.div
        style={{ scaleX: progress }}
        className={`absolute bottom-[-1px] left-0 right-0 h-px origin-left bg-gradient-to-r from-transparent via-cyan-400 to-cyan-200 transition-opacity ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Menú móvil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4.25rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="md:hidden overflow-hidden"
          >
            <div className="relative px-6 pt-8 pb-10 flex flex-col h-full">
              {/* Logo de fondo */}
              <VZLogo
                fill="rgba(255,255,255,0.04)"
                className="pointer-events-none absolute -right-16 bottom-32 w-80 h-80"
              />

              <nav className="relative flex flex-col">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06 }}
                    className={`flex items-center justify-between py-4 border-b border-white/10 text-2xl font-semibold ${
                      active === link.href ? "text-cyan-300" : "text-slate-100"
                    }`}
                  >
                    {link.name}
                    <ArrowUpRight className="w-5 h-5 text-slate-500" />
                  </motion.a>
                ))}
              </nav>

              <motion.a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="relative mt-8 flex items-center justify-center gap-2 w-full py-4 rounded-full font-semibold bg-gradient-to-r from-slate-100 to-slate-300 text-slate-950"
              >
                Agendar Consulta
                <ArrowUpRight className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
