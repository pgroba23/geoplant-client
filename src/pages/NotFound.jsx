import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-bold text-primary mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-foreground mb-2">
        Página no encontrada
      </h2>
      <p className="text-muted-foreground mb-8 max-w-md">
        La página que buscás no existe o fue movida. Podés volver al inicio para
        seguir navegando.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
      >
        <Home size={18} /> Volver al inicio
      </Link>
    </div>
  );
}
