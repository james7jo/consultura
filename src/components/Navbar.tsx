import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass py-4 px-8 flex justify-between items-center">
      {/* Logo de la empresa */}
      <div className="flex items-center gap-4">
        {/* Asegúrate de que el nombre del archivo coincida */}
        <Image 
          src="/logo.png" 
          alt="Logo VZ Consultora" 
          width={200} 
          height={50} 
          className="object-contain"
        />
      </div>
      
      {/* Menú de navegación */}
      <div className="hidden md:flex gap-6 text-sm tracking-wider uppercase text-slate-300">
        <a href="#servicios" className="hover:text-white transition">Servicios</a>
        <a href="#contacto" className="hover:text-white transition">Contacto</a>
      </div>
    </nav>
  );
}