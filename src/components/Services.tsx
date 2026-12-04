import { Building2, Scale, FileText, Users } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Condominios",
    desc: "Reglamentos internos, administración y conflictos vecinales.",
  },
  {
    icon: Scale,
    title: "Asesoría Legal",
    desc: "Consultoría jurídica permanente para juntas directivas.",
  },
  {
    icon: FileText,
    title: "Contratos",
    desc: "Redacción y revisión de contratos de alquiler y compraventa.",
  },
  {
    icon: Users,
    title: "Urbanizaciones",
    desc: "Constitución legal, estatutos y régimen de propiedad.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Nuestros <span className="gradient-text">Servicios</span>
        </h2>
        <p className="text-center text-slate-400 mb-16 max-w-xl mx-auto">
          Soluciones legales diseñadas para la realidad de edificios y
          comunidades.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="glass rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300"
            >
              <s.icon className="w-10 h-10 text-cyan-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}