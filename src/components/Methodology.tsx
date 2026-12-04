"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FileSearch,
  Compass,
  FileSignature,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  Award,
  ArrowUpRight,
} from "lucide-react";
import { VZLogo } from "./VZLogo";

const steps = [
  {
    n: "01",
    t: "Revisión",
    d: "Análisis documental y legal de su situación.",
    icon: FileSearch,
  },
  {
    n: "02",
    t: "Estrategia",
    d: "Plan de acción con requisitos claros.",
    icon: Compass,
  },
  {
    n: "03",
    t: "Trámite",
    d: "Redacción y gestión continua del proceso.",
    icon: FileSignature,
  },
  {
    n: "04",
    t: "Acompañamiento",
    d: "Respaldo permanente a copropietarios.",
    icon: ShieldCheck,
  },
];

const trayectoria = [
  { cargo: "Director Jurídico", lugar: "Consultoría Jurídica VZ", desde: 2009 },
  {
    cargo: "Docente",
    lugar: "Universidad Mayor de San Simón (UMSS)",
    desde: 2007,
  },
  {
    cargo: "CEO",
    lugar: "Fundación CREATING (Creando Organizaciones para Bolivia)",
    desde: 2005,
  },
];

const estudios = [
  "Derecho privado multidisciplinario y derecho corporativo",
  "Organizaciones sin fines de lucro",
  "Docencia universitaria basada en competencias",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function Methodology() {
  const [imgError, setImgError] = useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const primerAnio = Math.min(...trayectoria.map((t) => t.desde));
  const stats = [
    { value: `+${year - primerAnio}`, label: "años de trayectoria" },
    { value: String(estudios.length), label: "maestrías" },
    { value: `+${year - 2007}`, label: "años en docencia" },
  ];

  return (
    <section
      id="metodologia"
      className="relative py-20 sm:py-28 bg-[#060913]/40 border-y border-white/10 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* ---------- Encabezado ---------- */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300 mb-3">
            Metodología
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Un proceso claro,{" "}
            <span className="bg-gradient-to-r from-slate-100 via-cyan-300 to-slate-300 bg-clip-text text-transparent">
              de principio a fin.
            </span>
          </h2>
          <p className="mt-4 text-slate-400 sm:text-lg">
            Cuatro etapas para que su edificio o condominio tenga orden legal
            sin sorpresas.
          </p>
        </motion.div>

        {/* ---------- Pasos ---------- */}
        <div className="relative">
          {/* Línea conectora (escritorio) */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-white/10">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
              className="h-full origin-left bg-gradient-to-r from-cyan-400/0 via-cyan-400 to-cyan-300"
            />
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.li
                  key={step.n}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="group relative flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center"
                >
                  {/* Nodo con ícono */}
                  <div className="relative shrink-0 lg:mb-6">
                    <div className="absolute inset-0 rounded-2xl bg-cyan-400/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative grid place-items-center w-16 h-16 rounded-2xl bg-[#0a1020] border border-white/15 group-hover:border-cyan-400/50 transition-colors">
                      <Icon
                        className="w-7 h-7 text-cyan-300"
                        strokeWidth={1.6}
                      />
                      <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-md bg-slate-100 text-[10px] font-bold text-slate-950">
                        {step.n}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 p-5 rounded-2xl bg-white/[0.03] border border-white/10 group-hover:bg-white/[0.06] group-hover:-translate-y-1 transition-all duration-300 lg:w-full">
                    <h3 className="font-bold text-white text-lg">{step.t}</h3>
                    <p className="text-slate-400 text-sm mt-1.5 leading-relaxed">
                      {step.d}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* ---------- Director (Nosotros) ---------- */}
        <motion.div
          id="nosotros"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative mt-24 sm:mt-32 scroll-mt-28 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.015]"
        >
          <VZLogo
            fill="rgba(255,255,255,0.035)"
            className="pointer-events-none absolute -right-20 -top-20 w-[28rem] h-[28rem]"
          />

          <div className="relative grid lg:grid-cols-12">
            {/* Perfil */}
            <div className="lg:col-span-5 p-6 sm:p-10 lg:border-r border-b lg:border-b-0 border-white/10 flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-300/90 mb-6">
                Dirección Jurídica
              </p>

              <div className="flex items-center gap-5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-amber-300/70 via-slate-200/40 to-cyan-400/60" />
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#172038] border-4 border-[#0a0f1c] grid place-items-center overflow-hidden">
                    {!imgError ? (
                      <img
                        src="/image.png"
                        alt="Mgr. Daniel Valdivieso Zabalaga"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl font-bold text-amber-300">
                        DVZ
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                    Mgr. Daniel Valdivieso Zabalaga
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    Director Jurídico · Consultoría Jurídica VZ
                  </p>
                </div>
              </div>

              {/* Cifras */}
              <div className="grid grid-cols-3 gap-3 mt-8">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="p-3 sm:p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-center"
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
                      {s.value}
                    </div>
                    <div className="mt-1 text-[11px] sm:text-xs leading-tight text-slate-400">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#contacto"
                className="group/cta mt-8 lg:mt-auto lg:pt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-cyan-300 transition-colors self-start"
              >
                Agendar una consulta con el director
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
              </a>
            </div>

            {/* Trayectoria + Estudios */}
            <div className="lg:col-span-7 p-6 sm:p-10 grid sm:grid-cols-2 gap-10">
              {/* Trayectoria como línea de tiempo */}
              <div>
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 mb-6">
                  <Briefcase className="w-4 h-4" />
                  Trayectoria
                </h3>
                <ol className="relative border-l border-white/10 ml-1.5 space-y-7">
                  {trayectoria.map((t) => (
                    <li key={t.lugar} className="pl-6 relative">
                      <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34,211,238,0.5)]" />
                      <span className="text-xs font-medium text-cyan-300/90">
                        {t.desde} — Actualidad
                      </span>
                      <div className="mt-1 font-semibold text-white">
                        {t.cargo}
                      </div>
                      <div className="text-sm text-slate-400 leading-snug">
                        {t.lugar}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Perfil académico */}
              <div>
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300/90 mb-6">
                  <GraduationCap className="w-4 h-4" />
                  Perfil académico
                </h3>
                <ul className="space-y-3">
                  {estudios.map((e) => (
                    <li
                      key={e}
                      className="flex gap-3 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-amber-300/30 transition-colors"
                    >
                      <Award
                        className="w-5 h-5 shrink-0 text-amber-300/90 mt-0.5"
                        strokeWidth={1.6}
                      />
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Magíster en
                        </div>
                        <div className="text-sm text-slate-200 leading-snug">
                          {e}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
