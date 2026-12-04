import { FaInstagram, FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

const socials = [
  { 
    icon: FaInstagram, 
    url: "https://instagram.com/tufirma", 
    label: "Instagram" 
  },
  { 
    icon: FaFacebookF, 
    url: "https://facebook.com/tufirma", 
    label: "Facebook" 
  },
  { 
    icon: FaLinkedinIn, 
    url: "https://linkedin.com/company/tufirma", 
    label: "LinkedIn" 
  },
  { 
    icon: FaWhatsapp, 
    url: "https://wa.me/59178311428", 
    label: "WhatsApp" 
  },
];

export default function SocialBar() {
  return (
    <section id="contacto" className="py-24 px-6 text-center">
      <h2 className="text-4xl font-bold mb-4">
        Conecta con <span className="gradient-text">nosotros</span>
      </h2>
      <p className="text-slate-400 mb-10">
        Escanea el QR de nuestra tarjeta o síguenos en redes.
      </p>

      <div className="flex gap-6 justify-center">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="glass p-4 rounded-full hover:bg-cyan-500/20 hover:scale-110 transition"
          >
            <s.icon className="w-7 h-7 text-cyan-300" />
          </a>
        ))}
      </div>
    </section>
  );
}