"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-sm uppercase tracking-[0.3em] text-cyan-300 mb-4"
        >
          Asesoría Legal Inmobiliaria
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Protegemos tu <span className="gradient-text">edificio</span>,
          <br /> condominio y urbanización
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-6 text-lg text-slate-300"
        >
          Especialistas en propiedad horizontal, reglamentos internos y
          contratos. Confianza jurídica para tu comunidad.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex gap-4 justify-center flex-wrap"
        >
          <a
            href="#contacto"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-600 font-semibold hover:opacity-90 transition"
          >
            Solicitar asesoría
          </a>
          <a
            href="#servicios"
            className="px-8 py-3 rounded-full glass hover:bg-white/10 transition"
          >
            Ver servicios
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 text-sm animate-bounce">
        ↓ Desliza
      </div>
    </section>
  );
}