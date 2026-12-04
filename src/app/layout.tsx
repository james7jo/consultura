import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Consultoría Jurídica Integral VZ",
  description:
    "Asesoría jurídica especializada para edificios, condominios y copropietarios: personería jurídica, reglamentos, asambleas y respaldo legal integral.",
  icons: {
    icon: [
      { url: "/icon.jpeg", type: "image/png" },
      { url: "/icon.jpeg", rel: "shortcut icon", type: "image/png" },
    ],
    apple: [{ url: "/icon.jpeg", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth dark">
      <body
        className={`${jakarta.className} bg-[#060913] text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200`}
      >
        {children}
      </body>
    </html>
  );
}
