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
  BookOpen,
  ArrowUpRight,
} from "lucide-react";
import { VZLogo } from "./VZLogo";

/* ---------- Datos ---------- */
const steps = [
  {
    n: "01",
    t: "Revisión y auditoría legal",
    d: "Revisión y auditoría legal de la situación legal de la documentación.",
    icon: FileSearch,
  },
  {
    n: "02",
    t: "Estrategia legal",
    d: "Estrategia legal, con plazos concretos para la obtención de la personería jurídica o el trámite que precise.",
    icon: Compass,
  },
  {
    n: "03",
    t: "Tramitación",
    d: "Elaboración de la documentación requerida para el trámite conforme a la normativa legal vigente.",
    icon: FileSignature,
  },
  {
    n: "04",
    t: "Asesoramiento legal permanente",
    d: "Contamos con un equipo de asesores jurídicos especializados en derecho civil, inmobiliario, corporativo y de propiedad horizontal para cualquier consulta legal o tramitación que requiera la asociación de copropietarios.",
    icon: ShieldCheck,
  },
];

const trayectoria = [
  {
    cargo: "CEO y Director Jurídico",
    lugar: "Consultoría Jurídica VZ",
    desde: 2009,
  },
  {
    cargo: "CEO",
    lugar: "Fundación CREATING (Creando Organizaciones para Bolivia)",
    desde: 2005,
  },
  {
    cargo: "Docente Universitario",
    lugar: "Universidad Mayor de San Simón (UMSS)",
    desde: 2007,
  },
];

const formacionGrado = [
  {
    titulo: "Licenciatura en Derecho",
    institucion:
      "Facultad de Ciencias Jurídicas y Políticas · Universidad Mayor de San Simón (UMSS)",
  },
  {
    titulo: "Ingeniería Financiera",
    institucion: "Universidad Privada Boliviana (UPB)",
  },
];

const maestrias = [
  "Derecho privado multidisciplinario y derecho corporativo",
  "Organizaciones sin fines de lucro",
  "Docencia universitaria basada en competencias",
];

const diplomados = [
  "Derecho inmobiliario y de propiedad horizontal",
  "Derecho corporativo y empresarial",
  "Derecho procesal civil",
  "Docencia universitaria",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

type Tab = "trayectoria" | "formacion";

/* ---------- Componente ---------- */
export default function Methodology() {
  const [imgError, setImgError] = useState(false);
  const [year, setYear] = useState(2026);
  const [tab, setTab] = useState<Tab>("trayectoria");

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const primerAnio = Math.min(...trayectoria.map((t) => t.desde));
  const stats = [
    { value: `+${year - primerAnio}`, label: "años de trayectoria" },
    { value: String(maestrias.length), label: "maestrías" },
    { value: String(diplomados.length), label: "diplomados" },
  ];

  return (
    <section
      id="metodologia"
      className="relative py-16 sm:py-24 bg-[#060913]/40 border-y border-white/10 overflow-hidden scroll-mt-20"
    >
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      <div className="pointer-events-none absolute -top-32 -left-32 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* ================= Encabezado ================= */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Metodología
          </span>
          <h2 className="mt-4 text-[2rem] leading-[1.1] sm:text-5xl font-extrabold tracking-tight text-white">
            Un proceso claro,{" "}
            <span className="bg-gradient-to-r from-slate-100 via-cyan-300 to-slate-300 bg-clip-text text-transparent">
              de principio a fin.
            </span>
          </h2>
          <p className="mt-3 text-slate-400 text-[15px] sm:text-lg leading-relaxed">
            Cuatro etapas para que su edificio o condominio tenga orden legal
            sin sorpresas.
          </p>
        </motion.div>

        {/* ================= Pasos ================= */}
        <div className="relative">
          {/* Línea vertical (móvil / tablet) */}
          <div className="lg:hidden absolute left-[27px] top-4 bottom-4 w-px bg-white/10">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="h-full w-full origin-top bg-gradient-to-b from-cyan-400 via-cyan-400/60 to-cyan-400/0"
            />
          </div>
          {/* Línea horizontal (escritorio) */}
          <div className="hidden lg:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-white/10">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.4, ease: "easeInOut", delay: 0.2 }}
              className="h-full origin-left bg-gradient-to-r from-cyan-400/0 via-cyan-400 to-cyan-300"
            />
          </div>

          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-5 lg:gap-5">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.li
                  key={step.n}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative flex lg:flex-col gap-4 lg:gap-0"
                >
                  {/* Nodo */}
                  <div className="relative z-10 shrink-0 lg:mx-auto lg:mb-5">
                    <div className="absolute inset-0 rounded-2xl bg-cyan-400/25 blur-lg opacity-60 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity" />
                    <div className="relative grid place-items-center w-14 h-14 rounded-2xl bg-[#0a1020] border border-cyan-400/30 lg:border-white/15 lg:group-hover:border-cyan-400/50 transition-colors">
                      <Icon
                        className="w-6 h-6 text-cyan-300"
                        strokeWidth={1.6}
                      />
                    </div>
                  </div>

                  {/* Tarjeta */}
                  <div className="relative flex-1 lg:h-full p-4 sm:p-5 rounded-2xl bg-white/[0.035] border border-white/10 lg:group-hover:bg-white/[0.06] lg:group-hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                    <span className="pointer-events-none absolute -right-1 -top-3 text-6xl font-black text-white/[0.04] select-none">
                      {step.n}
                    </span>
                    <span className="text-[11px] font-bold tracking-[0.2em] text-cyan-400">
                      PASO {step.n}
                    </span>
                    <h3 className="mt-1 font-bold text-white text-base sm:text-lg leading-snug">
                      {step.t}
                    </h3>
                    <p className="mt-1.5 text-slate-400 text-sm leading-relaxed">
                      {step.d}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* ================= Director (Nosotros) ================= */}
        <motion.div
          id="nosotros"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="relative mt-16 sm:mt-28 scroll-mt-24 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.015]"
        >
          <VZLogo
            fill="rgba(255,255,255,0.035)"
            className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 sm:w-[28rem] sm:h-[28rem]"
          />

          <div className="relative grid lg:grid-cols-12">
            {/* ---------- Perfil ---------- */}
            <div className="lg:col-span-4 p-6 sm:p-10 lg:border-r border-b lg:border-b-0 border-white/10 flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-300/90">
                Dirección Jurídica
              </span>

              {/* Foto */}
              <div className="relative mt-6">
                <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-amber-300/25 to-cyan-400/25 blur-2xl" />
                <div className="relative p-[3px] rounded-full bg-gradient-to-br from-amber-300 via-slate-200/60 to-cyan-400">
                  <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#172038] border-4 border-[#0a0f1c] grid place-items-center overflow-hidden">
                    {!imgError ? (
                      <img
                        src="/image.png"
                        alt="Mgr. Daniel Valdivieso Zabalaga"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl font-bold text-amber-300">
                        DVZ
                      </span>
                    )}
                  </div>
                </div>
                {/* Insignia */}
                <span className="absolute bottom-1 right-1 grid place-items-center w-9 h-9 rounded-full bg-[#0a0f1c] border border-white/15">
                  <VZLogo className="w-6 h-6" />
                </span>
              </div>

              <h3 className="mt-5 text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight text-balance">
                Mgr. Daniel Valdivieso Zabalaga
              </h3>
              <p className="mt-2 flex flex-col sm:flex-row items-center lg:items-start gap-1.5 sm:gap-2 text-sm text-slate-400">
                <span className="px-2 py-0.5 rounded-md bg-amber-300/10 border border-amber-300/20 text-amber-200 text-xs font-semibold">
                  CEO y Director Jurídico
                </span>
                Consultoría Jurídica VZ
              </p>

              {/* Cifras */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-7 w-full">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="py-3 px-2 sm:p-4 rounded-2xl bg-white/[0.04] border border-white/10 text-center"
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
                      {s.value}
                    </div>
                    <div className="mt-0.5 text-[11px] sm:text-xs leading-tight text-slate-400">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#contacto"
                className="group mt-7 lg:mt-auto lg:pt-8 w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 lg:p-0 rounded-full lg:rounded-none bg-white/[0.06] lg:bg-transparent border border-white/10 lg:border-0 text-sm font-semibold text-white hover:text-cyan-300 transition-colors"
              >
                Agendar consulta
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* ---------- Trayectoria + Formación ---------- */}
            <div className="lg:col-span-8 p-5 sm:p-10">
              {/* Selector (solo móvil / tablet) */}
              <div
                role="tablist"
                className="lg:hidden relative grid grid-cols-2 p-1 mb-6 rounded-full bg-white/[0.04] border border-white/10"
              >
                {(
                  [
                    {
                      id: "trayectoria",
                      label: "Trayectoria",
                      icon: Briefcase,
                    },
                    {
                      id: "formacion",
                      label: "Formación",
                      icon: GraduationCap,
                    },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const on = tab === id;
                  return (
                    <button
                      key={id}
                      role="tab"
                      aria-selected={on}
                      onClick={() => setTab(id)}
                      className={`relative flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                        on ? "text-slate-950" : "text-slate-400"
                      }`}
                    >
                      {on && (
                        <motion.span
                          layoutId="tab-pill"
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-slate-100 to-slate-300"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                        />
                      )}
                      <Icon className="relative w-4 h-4" />
                      <span className="relative">{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid lg:grid-cols-2 gap-10">
                {/* Trayectoria */}
                <div
                  className={
                    tab === "trayectoria" ? "block" : "hidden lg:block"
                  }
                >
                  <h4 className="hidden lg:flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300 mb-6">
                    <Briefcase className="w-4 h-4" />
                    Trayectoria
                  </h4>
                  <ol className="relative border-l border-white/10 ml-1.5 space-y-5">
                    {trayectoria.map((t) => (
                      <li key={t.lugar} className="relative pl-6">
                        <span className="absolute -left-[5px] top-4 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34,211,238,0.5)]" />
                        <div className="p-4 rounded-2xl bg-white/[0.035] border border-white/10">
                          <span className="inline-block px-2 py-0.5 rounded-md bg-cyan-400/10 text-[11px] font-semibold text-cyan-300">
                            {t.desde} — Actualidad
                          </span>
                          <div className="mt-2 font-semibold text-white leading-snug">
                            {t.cargo}
                          </div>
                          <div className="text-sm text-slate-400 leading-snug">
                            {t.lugar}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Formación */}
                <div
                  className={tab === "formacion" ? "block" : "hidden lg:block"}
                >
                  <h4 className="hidden lg:flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300/90 mb-6">
                    <GraduationCap className="w-4 h-4" />
                    Perfil académico
                  </h4>

                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-3">
                    Formación de grado
                  </p>
                  <ul className="space-y-2.5">
                    {formacionGrado.map((g) => (
                      <li
                        key={g.titulo}
                        className="flex gap-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10"
                      >
                        <GraduationCap
                          className="w-5 h-5 shrink-0 text-cyan-300 mt-0.5"
                          strokeWidth={1.6}
                        />
                        <div>
                          <div className="text-sm font-semibold text-white leading-snug">
                            {g.titulo}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-400 leading-snug">
                            {g.institucion}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-3">
                    Maestrías
                  </p>
                  <ul className="space-y-2.5">
                    {maestrias.map((m) => (
                      <li
                        key={m}
                        className="flex gap-3 p-3.5 rounded-2xl bg-gradient-to-r from-amber-300/[0.07] to-transparent border border-amber-300/15"
                      >
                        <Award
                          className="w-5 h-5 shrink-0 text-amber-300 mt-0.5"
                          strokeWidth={1.6}
                        />
                        <div className="text-sm text-slate-200 leading-snug">
                          <span className="text-amber-200/80 font-medium">
                            Magíster en{" "}
                          </span>
                          {m}
                        </div>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 mb-3">
                    Diplomados
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {diplomados.map((d) => (
                      <li
                        key={d}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-[13px] text-slate-300 leading-tight"
                      >
                        <BookOpen className="w-3.5 h-3.5 shrink-0 text-cyan-300/80" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
