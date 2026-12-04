"use client";

import { motion } from "framer-motion";
import {
  Building2,
  FileCheck2,
  ScrollText,
  Landmark,
  BookOpenCheck,
  Users,
} from "lucide-react";

const services = [
  {
    icon: FileCheck2,
    title: "Tramitación de Personerías Jurídicas",
    description:
      "Gestión integral para la constitución y formalización de personerías jurídicas de condominios, edificios y organizaciones.",
  },
  {
    icon: ScrollText,
    title: "Estatutos Orgánicos y Reglamentos Internos",
    description:
      "Elaboración y adecuación de estatutos y reglamentos internos para una convivencia y administración ordenada.",
  },
  {
    icon: BookOpenCheck,
    title: "Actas y Desarrollo de Libro de Actas",
    description:
      "Redacción formal de actas de asamblea y organización y desarrollo del libro de actas.",
  },
  {
    icon: Landmark,
    title: "Asociaciones, ONGs y Fundaciones",
    description:
      "Asesoramiento jurídico especializado para organizaciones sin fines de lucro, asociaciones, ONGs y fundaciones.",
  },
  {
    icon: Building2,
    title: "Condominios, Edificios y Copropietarios",
    description:
      "Acompañamiento legal continuo a copropietarios, directorios y administraciones en propiedad horizontal.",
  },
  {
    icon: Users,
    title: "Derecho Privado y Corporativo",
    description:
      "Respaldo jurídico en acuerdos, estructuras institucionales y gestión normativa.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16 bg-[#060913]/55 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-white/10">
          <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider">
            Servicios Jurídicos
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-3 mb-4">
            Consultora jurídica integral para condominios, edificios y
            copropietarios
          </h2>
          <p className="text-slate-300 text-lg">
            Soluciones legales precisas en personería jurídica, normativa
            interna, actas y organizaciones sin fines de lucro.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group p-8 rounded-3xl bg-[#060913]/55 hover:bg-[#060913]/70 border border-white/10 hover:border-cyan-400/40 backdrop-blur-md transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
