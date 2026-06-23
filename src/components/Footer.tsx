import Link from "next/link";
import { footerLinks } from "@/data/landing";

const nav = [
  { label: "Inicio", href: "/" },
  { label: "Recetas", href: "#catalogo" },
  { label: "Favoritos", href: "/favorites" },
];

export default function Footer() {
  const { social, contact } = footerLinks;

  return (
    <footer className="border-t border-white/[0.06] bg-mars-surface/30 mt-12 md:mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <p className="font-serif text-mars-gold tracking-[0.2em] text-sm font-semibold mb-4">RECETARIO</p>
            <p className="text-mars-muted text-sm font-light leading-relaxed max-w-xs">
              Recetas sencillas, explicadas paso a paso para que cocines sin complicaciones.
            </p>
          </div>
          <div>
            <p className="eyebrow text-[0.625rem] mb-5">Navegación</p>
            <ul className="space-y-3">
              {nav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-mars-muted text-sm hover:text-mars-gold-light transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-[0.625rem] mb-5">Contacto</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`mailto:${contact.email}`} className="text-mars-muted hover:text-mars-gold-light transition-colors">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-mars-muted hover:text-mars-gold-light transition-colors">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-[0.625rem] mb-5">Síguenos</p>
            <ul className="space-y-3">
              {social.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-mars-muted text-sm hover:text-mars-gold-light transition-colors duration-300">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 md:mt-14 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-mars-muted text-xs tracking-wide font-light">
            © {new Date().getFullYear()} Recetario. Todos los derechos reservados.
          </p>
          <p className="text-mars-muted/60 text-xs tracking-[0.15em] uppercase">Hecho con dedicación</p>
        </div>
      </div>
    </footer>
  );
}
