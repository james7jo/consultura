"use client";

import {
  Building2,
  FileCheck2,
  ScrollText,
  BookOpenCheck,
  Users,
  Landmark,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Derecho Inmobiliario, Corporativo y Civil",
    desc: "Asesoría y respaldo legal para edificios, condominios, copropietarios y operaciones inmobiliarias y civiles.",
  },
  {
    icon: Users,
    title: "Asesoría al Directorio y Normativa",
    desc: "Acompañamiento al directorio en registros y cumplimiento de normativa municipal, departamental y nacional vigente.",
  },
  {
    icon: FileCheck2,
    title: "Personerías Jurídicas",
    desc: "Tramitación y formalización de personerías jurídicas para condominios, edificios y copropiedades.",
  },
  {
    icon: ScrollText,
    title: "Estatutos y Reglamentos Internos",
    desc: "Elaboración y adecuación de estatutos orgánicos y reglamentos internos para la gestión y convivencia.",
  },
  {
    icon: BookOpenCheck,
    title: "Actas y Libro de Actas",
    desc: "Redacción formal de actas de asamblea y organización y desarrollo del libro de actas.",
  },
  {
    icon: Landmark,
    title: "Registros y Gestión Institucional",
    desc: "Seguimiento en registros y trámites ante instancias municipales, departamentales y nacionales.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-6 bg-[#060913]/55 backdrop-blur-md p-5 rounded-2xl border border-white/10">
          <span className="text-cyan-400 font-semibold text-xs uppercase tracking-wider">
            Servicios
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
            Derecho inmobiliario, corporativo y civil
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm mt-1.5">
            Asesoramos al directorio en registros y normativa municipal,
            departamental y nacional vigente.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="p-5 rounded-2xl bg-[#060913]/55 hover:bg-[#060913]/70 border border-white/10 backdrop-blur-md transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-bold text-white text-base">{s.title}</h3>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
