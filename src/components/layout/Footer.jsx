import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & about */}
          <div>
            <img
              src="/images/footer-logo.png"
              alt="Geoplant"
              className="h-12 w-auto mb-4"
            />
            <p className="text-sm leading-relaxed">
              Vivero mayorista dedicado a la producción y comercialización de
              plantines florales, aromáticas, hortícolas y ornamentales.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navegación</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/quienes-somos" className="hover:text-primary transition-colors">
                  Quiénes Somos
                </Link>
              </li>
              <li>
                <Link to="/servicios" className="hover:text-primary transition-colors">
                  Servicios
                </Link>
              </li>
              <li>
                <Link to="/productos" className="hover:text-primary transition-colors">
                  Productos
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-primary transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-primary" />
                <span>Ruta 36 Km 44, La Plata, Buenos Aires, Argentina</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-primary" />
                <span>(0221) 472-1234</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0 text-primary" />
                <span>info@geoplant.com.ar</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} className="shrink-0 text-primary" />
                <span>Lun - Vie: 8:00 - 17:00</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} Geoplant. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
