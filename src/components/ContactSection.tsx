"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, ArrowUpRight } from "lucide-react";

/* ---------- Datos ---------- */
const WHATSAPP_URL = "https://wa.me/message/3LQVDMO23LIFN1";

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Edif.+Pinto+Palace+Calle+Jord%C3%A1n+San+Mart%C3%ADn+Cochabamba";

const temas = [
  "Personería jurídica",
  "Estatutos / reglamentos",
  "Actas y asambleas",
  "ONG / fundación",
  "Otro",
];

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

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.07.9.92-2.99-.2-.31a8.2 8.2 0 1 1 6.83 3.73Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.35-2.93c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.43l-.75-1.82c-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.73 2.73 0 0 0-.85 2.03 4.74 4.74 0 0 0 1 2.52 10.8 10.8 0 0 0 4.15 3.66c1.54.67 2.15.72 2.92.6.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.17-.46-.29Z" />
    </svg>
  );
}

const datos = [
  {
    icon: MapPin,
    label: "Oficina",
    value:
      "Edif. Pinto Palace, C. Jordán entre San Martín y Lanza, piso 4, of. 404",
    href: mapsUrl,
    cta: "Ver en el mapa",
    external: true,
  },
  {
    icon: Clock,
    label: "Horario",
    value: "8:30 – 12:30 · 14:00 – 18:00",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "76496644",
    href: "tel:+59176496644",
  },
  {
    icon: Mail,
    label: "Correo",
    value: "vzconsultoriajuridica@gmail.com",
    href: "mailto:vzconsultoriajuridica@gmail.com",
  },
];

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

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl bg-[#060913]/70 border border-white/10 text-base sm:text-sm text-white placeholder-slate-500 " +
  "focus:outline-none focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/20 transition";

/* ---------- Componente ---------- */
export default function ContactSection() {
  const [form, setForm] = useState({
    nombre: "",
    organizacion: "",
    telefono: "",
    tema: "",
    mensaje: "",
  });

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const org = form.organizacion.trim();
    const tel = form.telefono.trim();
    let texto = `Hola Mgr. Daniel Valdivieso, soy *${form.nombre.trim()}*${org ? ` (${org})` : ""}.`;
    if (form.tema) texto += `\nTema: *${form.tema}*`;
    texto += `\n\n${form.mensaje.trim()}`;
    if (tel) texto += `\n\nTeléfono: ${tel}`;

    const separator = WHATSAPP_URL.includes("?") ? "&" : "?";
    const url = `${WHATSAPP_URL}${separator}text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contacto" className="relative py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.015] backdrop-blur-md"
        >
          <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

          <div className="grid lg:grid-cols-5">
            {/* ---------- Info ---------- */}
            <div
              id="ubicacion"
              className="lg:col-span-2 p-5 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Contacto
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Hablemos de su caso
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Cochabamba, Bolivia · Presencial y virtual
              </p>

              <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-4">
                {datos.map(
                  ({ icon: Icon, label, value, href, cta, external }) => {
                    const body = (
                      <>
                        <span className="grid place-items-center w-9 h-9 shrink-0 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 group-hover:bg-cyan-400/20 transition-colors">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            {label}
                          </span>
                          <span
                            className={`block text-sm text-slate-200 leading-snug break-words ${
                              href ? "group-hover:text-white" : ""
                            }`}
                          >
                            {value}
                          </span>
                          {cta && (
                            <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300">
                              {cta}
                              <ArrowUpRight className="w-3 h-3" />
                            </span>
                          )}
                        </span>
                      </>
                    );
                    return (
                      <li
                        key={label}
                        className={
                          label === "Oficina"
                            ? "sm:col-span-2 lg:col-span-1"
                            : ""
                        }
                      >
                        {href ? (
                          <a
                            href={href}
                            {...(external
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                            className="group flex items-start gap-3"
                          >
                            {body}
                          </a>
                        ) : (
                          <div className="group flex items-start gap-3">
                            {body}
                          </div>
                        )}
                      </li>
                    );
                  },
                )}
              </ul>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  WhatsApp
                </a>
                <div className="flex items-center gap-2 ml-auto">
                  {redes.map(({ name, href, icon: Icon, hover }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className={`grid place-items-center w-9 h-9 rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 ${hover}`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* ---------- Formulario ---------- */}
            <form
              onSubmit={handleWhatsApp}
              className="lg:col-span-3 p-5 sm:p-8 space-y-4"
            >
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  Consulta directa
                </h3>
                <p className="text-sm text-slate-400">
                  Complete el formulario y continúe la conversación por
                  WhatsApp.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-xs font-medium text-slate-300 mb-1.5">
                    Nombre completo <span className="text-cyan-400">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    autoComplete="name"
                    value={form.nombre}
                    onChange={set("nombre")}
                    placeholder="Su nombre"
                    className={inputCls}
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium text-slate-300 mb-1.5">
                    Teléfono
                  </span>
                  <input
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={form.telefono}
                    onChange={set("telefono")}
                    placeholder="Ej. 76496644"
                    className={inputCls}
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-medium text-slate-300 mb-1.5">
                  Edificio / condominio / organización
                </span>
                <input
                  type="text"
                  autoComplete="organization"
                  value={form.organizacion}
                  onChange={set("organizacion")}
                  placeholder="Nombre de su edificio o entidad"
                  className={inputCls}
                />
              </label>

              <fieldset>
                <legend className="block text-xs font-medium text-slate-300 mb-1.5">
                  Tema
                </legend>
                <div className="flex flex-wrap gap-2">
                  {temas.map((t) => {
                    const on = form.tema === t;
                    return (
                      <button
                        type="button"
                        key={t}
                        onClick={() =>
                          setForm((f) => ({ ...f, tema: on ? "" : t }))
                        }
                        aria-pressed={on}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                          on
                            ? "bg-cyan-400/15 border-cyan-400/50 text-cyan-200"
                            : "bg-white/[0.03] border-white/10 text-slate-400 hover:text-white hover:border-white/25"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <label className="block">
                <span className="block text-xs font-medium text-slate-300 mb-1.5">
                  Mensaje <span className="text-cyan-400">*</span>
                </span>
                <textarea
                  rows={3}
                  required
                  value={form.mensaje}
                  onChange={set("mensaje")}
                  placeholder="Cuéntenos qué trámite, reglamento o asesoría necesita…"
                  className={`${inputCls} resize-none`}
                />
              </label>

              <button
                type="submit"
                className="group w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-semibold bg-gradient-to-r from-slate-100 to-slate-300 text-slate-950 hover:from-cyan-300 hover:to-cyan-400 transition-all shadow-lg shadow-black/40"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Enviar por WhatsApp
                <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
