"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, MapPin, ArrowUpRight, ArrowLeft } from "lucide-react";
import { VZEmblem } from "./VZLogo";

const WHATSAPP_URL = "https://wa.me/message/3LQVDMO23LIFN1";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Edif.+Pinto+Palace+Calle+Jord%C3%A1n+San+Mart%C3%ADn+Cochabamba";
const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Edificio%20Pinto%20Palace%20Calle%20Jordan%20Cochabamba&t=&z=16&ie=UTF8&iwloc=&output=embed";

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
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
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

const socialButtons = [
  {
    label: "WHATSAPP",
    href: WHATSAPP_URL,
    badgeBg: "bg-emerald-500 text-white",
    icon: WhatsAppIcon,
  },
  {
    label: "INSTAGRAM",
    href: "https://www.instagram.com/consultoriajuridicavz?knvt=MXdhZ3BpMjQ4MTZiaA%3D%3D&utm_source=qr",
    badgeBg:
      "bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white",
    icon: InstagramIcon,
  },
  {
    label: "FACEBOOK",
    href: "https://www.facebook.com/share/152LuLokcte/?mibextid=wwXIfr",
    badgeBg: "bg-[#1877F2] text-white",
    icon: FacebookIcon,
  },
  {
    label: "TIKTOK",
    href: "https://www.tiktok.com/@consultoriajuridi18?_r=1&_t=ZS-9BvxeF46aFo",
    badgeBg: "bg-slate-950 text-cyan-300 border border-cyan-400/40",
    icon: TikTokIcon,
  },
];

const SECTION_HASHES = [
  "#servicios",
  "#metodologia",
  "#nosotros",
  "#contacto",
  "#ubicacion",
];

export default function LandingPortal({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showFullSite, setShowFullSite] = useState(false);

  useEffect(() => {
    const syncFromLocation = () => {
      const hash = window.location.hash;
      const params = new URLSearchParams(window.location.search);
      const isWeb = params.get("web") === "1" || SECTION_HASHES.includes(hash);
      setShowFullSite(isWeb);
    };

    syncFromLocation();
    window.addEventListener("popstate", syncFromLocation);
    window.addEventListener("hashchange", syncFromLocation);

    return () => {
      window.removeEventListener("popstate", syncFromLocation);
      window.removeEventListener("hashchange", syncFromLocation);
    };
  }, []);

  const abrirPaginaWeb = () => {
    const url = new URL(window.location.href);
    url.searchParams.set("web", "1");
    url.hash = "";
    window.history.pushState({ web: true }, "", url.toString());
    setShowFullSite(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const volverAlPortal = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete("web");
    url.hash = "";
    window.history.replaceState(null, "", url.pathname + url.search);
    setShowFullSite(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const videoSrc = showFullSite ? "/video2.mp4" : "/fondo-vz.mp4";

  return (
    <>
      {/* Fondo dinámico según la vista */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <video
          key={videoSrc}
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-105 opacity-75"
        />
        <div className="absolute inset-0 bg-[#060913]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060913]/65 via-transparent to-[#060913]/75" />
      </div>

      <AnimatePresence mode="wait">
        {!showFullSite ? (
          <motion.div
            key="bio-portal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            className="min-h-screen flex flex-col justify-between max-w-md mx-auto px-5 py-7 sm:py-10"
          >
            {/* Cabecera con Logo VZ */}
            <div className="text-center">
              <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28 mb-3 flex items-center justify-center">
                <div className="absolute inset-1 rounded-full bg-cyan-400/20 blur-xl" />
                <VZEmblem className="relative w-full h-full drop-shadow-[0_0_16px_rgba(103,232,249,0.3)]" />
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white uppercase drop-shadow">
                CONSULTORÍA JURÍDICA VZ
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-slate-200">
                Derecho inmobiliario, corporativo y civil
              </p>
              <p className="mt-5 text-sm font-bold text-white tracking-wide">
                ¡Contáctanos!
              </p>
            </div>

            {/* Botones tipo cápsula */}
            <div className="my-5 space-y-3">
              <button
                type="button"
                onClick={abrirPaginaWeb}
                className="group w-full flex items-center p-2 rounded-full bg-cyan-500/25 hover:bg-cyan-400/35 border border-cyan-300/35 backdrop-blur-md shadow-lg shadow-black/30 transition-all active:scale-[0.99]"
              >
                <span className="w-11 h-11 rounded-full bg-gradient-to-br from-sky-200 to-cyan-400 text-slate-950 flex items-center justify-center shrink-0 shadow">
                  <Globe className="w-6 h-6" />
                </span>
                <span className="flex-1 text-center pr-11 font-extrabold text-sm sm:text-base tracking-wider text-white">
                  PÁGINA WEB
                </span>
              </button>

              {socialButtons.map(({ label, href, badgeBg, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full flex items-center p-2 rounded-full bg-cyan-500/20 hover:bg-cyan-400/30 border border-cyan-300/25 backdrop-blur-md shadow-lg shadow-black/30 transition-all active:scale-[0.99]"
                >
                  <span
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 shadow ${badgeBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="flex-1 text-center pr-11 font-extrabold text-sm sm:text-base tracking-wider text-white">
                    {label}
                  </span>
                </a>
              ))}
            </div>

            {/* Tarjeta inferior de ubicación / mapa */}
            <div className="relative rounded-2xl overflow-hidden border border-white/20 bg-[#060913]/70 backdrop-blur-md shadow-xl">
              <div className="relative h-28 w-full overflow-hidden">
                <iframe
                  title="Ubicación Consultoría Jurídica VZ"
                  src={MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 opacity-85 pointer-events-none"
                />
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir ubicación en Google Maps"
                  className="absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent flex items-end justify-between p-3"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#060913]/85 px-3 py-1.5 rounded-full border border-white/15">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="truncate max-w-[230px]">
                      Edif. Pinto Palace · Piso 4, Of. 404
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-cyan-300 bg-[#060913]/85 px-2.5 py-1.5 rounded-full border border-cyan-400/30">
                    Mapa <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="full-site"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            {children}

            <button
              type="button"
              onClick={volverAlPortal}
              className="fixed bottom-6 left-5 z-50 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#060913]/85 hover:bg-[#060913] text-slate-200 hover:text-cyan-300 border border-white/15 backdrop-blur-md text-xs font-semibold shadow-lg transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Enlaces</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
