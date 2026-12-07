"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { VZEmblem, VZLines } from "./VZLogo";

const especialidades = ["Asociaciones", "Copropietarios"].filter(Boolean);

const servicios = [
  "Derecho inmobiliario, corporativo y civil",
  "Asesoría al directorio en registros",
  "Normativa municipal, departamental y nacional vigente",
  "Personerías jurídicas",
  "Estatutos y reglamentos internos",
  "Actas y libro de actas",
];

/* ---------- Logo VZ 3D giratorio ---------- */
function Emblema3D() {
  const reduce = useReducedMotion();
  const grosor = 12; // capas del canto (px de espesor)
  const capas = Array.from({ length: grosor }, (_, i) => i - grosor / 2);

  return (
    <div className="relative mx-auto w-56 sm:w-72 lg:w-[26rem] aspect-[1010/1005]">
      {/* Resplandor */}
      <div className="absolute inset-[10%] rounded-full bg-cyan-400/20 blur-3xl" />

      {/* Líneas del logo: quietas, el globo gira entre ellas */}
      <VZLines className="absolute inset-0 w-full h-full drop-shadow-[0_0_6px_rgba(255,255,255,0.35)]" />

      <div className="absolute inset-0" style={{ perspective: 1200 }}>
        <motion.div
          className="relative w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
          animate={reduce ? undefined : { rotateY: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          {/* Canto (capas apiladas = grosor metálico) */}
          {capas.map((z) => (
            <VZEmblem
              key={z}
              fill="#4b5260"
              className="absolute inset-0 w-full h-full"
              style={{ transform: `translateZ(${z}px)` }}
            />
          ))}

          {/* Frente */}
          <VZEmblem
            className="absolute inset-0 w-full h-full drop-shadow-[0_0_18px_rgba(103,232,249,0.25)]"
            style={{
              transform: `translateZ(${grosor / 2 + 0.5}px)`,
              backfaceVisibility: "hidden",
            }}
          />
          {/* Reverso (se lee bien al dar la vuelta) */}
          <VZEmblem
            className="absolute inset-0 w-full h-full"
            style={{
              transform: `rotateY(180deg) translateZ(${grosor / 2 + 0.5}px)`,
              backfaceVisibility: "hidden",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- Palabra rotativa ---------- */
function PalabraRotativa() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (especialidades.length <= 1 || reduce) return;
    const id = setInterval(
      () => setI((n) => (n + 1) % especialidades.length),
      2200,
    );
    return () => clearInterval(id);
  }, [reduce]);

  const palabraActual = especialidades[i % especialidades.length] ?? "";

  if (reduce) {
    return (
      <span className="font-semibold text-cyan-300 whitespace-nowrap">
        {palabraActual}
      </span>
    );
  }

  return (
    <span className="relative inline-block h-[1.25em] min-w-[11ch] overflow-hidden align-bottom text-center lg:text-left">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={palabraActual}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="block leading-[1.25] font-semibold text-cyan-300 whitespace-nowrap"
        >
          {palabraActual}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ---------- Hero ---------- */
export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative flex flex-col justify-center pt-24 pb-10 sm:pt-28 sm:pb-14 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-6 items-center">
          {/* Emblema: arriba en móvil, derecha en escritorio */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-1 lg:order-2 py-4"
          >
            <Emblema3D />
          </motion.div>

          {/* Texto */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-4 drop-shadow"
            >
              <span className="bg-gradient-to-r from-slate-100 via-cyan-300 to-slate-300 bg-clip-text text-transparent">
                Consultora Jurídica Integral{" "}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-xl text-slate-200 max-w-xl mx-auto lg:mx-0 mb-3 leading-relaxed drop-shadow-sm"
            >
              Respaldo legal en derecho inmobiliario, corporativo y civil para
              edificios, condominios y copropietarios —contamos con{" "}
              <span className="font-bold text-cyan-300 underline decoration-cyan-400/60 underline-offset-4">
                más de 185 asociaciones
              </span>{" "}
              constituidas legalmente a nivel nacional—, asesorando al
              directorio en registros y normativa municipal, departamental y
              nacional vigente.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-base sm:text-xl text-slate-300 mb-8"
            >
              Especialistas en <PalabraRotativa />
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#contacto"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold bg-gradient-to-r from-slate-100 to-slate-300 text-slate-950 hover:from-cyan-300 hover:to-cyan-400 transition-all shadow-lg shadow-black/40"
              >
                Consultar Ahora
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#servicios"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold bg-[#060913]/60 hover:bg-[#060913]/80 backdrop-blur-md border border-white/15 text-white transition-all"
              >
                Ver Servicios
              </a>
            </motion.div>
          </div>
        </div>

        {/* Cinta de servicios en movimiento */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 sm:mt-16 py-4 border-y border-white/10 bg-[#060913]/40 backdrop-blur-sm overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          <motion.div
            className="flex w-max"
            animate={reduce ? undefined : { x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          >
            {[...servicios, ...servicios].map((s, idx) => (
              <span
                key={idx}
                className="flex items-center gap-3 pr-10 text-sm sm:text-base text-slate-300 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_2px_rgba(34,211,238,0.6)]" />
                {s}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
