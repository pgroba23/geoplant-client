import { Link } from "react-router-dom";

const API_UPLOADS = import.meta.env.VITE_UPLOADS_URL;

export default function ProductCard({ producto }) {
  const badgeColor =
    producto.estado?.nombre === "Oferta"
      ? "bg-red-500"
      : producto.estado?.nombre === "Nuevo"
        ? "bg-green-500"
        : null;

  return (
    <Link
      to={`/productos/${producto.id}`}
      className="group rounded-xl overflow-hidden border border-border bg-white shadow-sm hover:shadow-lg transition-shadow"
    >
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={`${API_UPLOADS}/${producto.nombreArchivo}`}
          alt={producto.nombre}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => {
            e.target.src = "/images/home-foto2.jpg";
          }}
        />
        {badgeColor && (
          <span
            className={`absolute top-2 right-2 ${badgeColor} text-white text-xs font-bold px-2 py-1 rounded-md`}
          >
            {producto.estado.nombre}
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs text-muted-foreground mb-1">
          {producto.categoria?.nombre}
        </p>
        <h3 className="font-semibold text-foreground text-sm leading-tight mb-2 group-hover:text-primary transition-colors">
          {producto.nombre}
        </h3>
        {producto.precio > 0 && (
          <p className="text-primary font-bold">
            ${Number(producto.precio).toFixed(2)}
          </p>
        )}
      </div>
    </Link>
  );
}
