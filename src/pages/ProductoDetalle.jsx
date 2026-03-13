import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProducto } from "@/lib/api";
import { ArrowLeft, Loader2, Tag, Layers } from "lucide-react";

const API_UPLOADS = import.meta.env.VITE_UPLOADS_URL;

export default function ProductoDetalle() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getProducto(id)
      .then((data) => {
        if (!cancelled) setProducto(data);
      })
      .catch((e) => {
        if (!cancelled) setError(e.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <Loader2 size={32} className="animate-spin text-primary" />
      </div>
    );
  }

  if (error || !producto) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <p className="text-destructive mb-4">
          {error || "Producto no encontrado"}
        </p>
        <Link
          to="/productos"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80"
        >
          <ArrowLeft size={18} /> Volver al catálogo
        </Link>
      </div>
    );
  }

  const badgeColor =
    producto.estado?.nombre === "Oferta"
      ? "bg-red-500"
      : producto.estado?.nombre === "Nuevo"
        ? "bg-green-500"
        : null;

  return (
    <>
      {/* Banner */}
      <section className="bg-primary py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/productos"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-2 transition-colors"
          >
            <ArrowLeft size={16} /> Volver al catálogo
          </Link>
          <h1 className="text-3xl font-bold text-white">{producto.nombre}</h1>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Image */}
            <div className="relative rounded-xl overflow-hidden border border-border bg-muted shadow-md">
              <img
                src={`${API_UPLOADS}/${producto.nombreArchivo}`}
                alt={producto.nombre}
                className="w-full h-auto min-h-[300px] object-cover"
                onError={(e) => {
                  e.target.src = "/images/home-foto2.jpg";
                }}
              />
              {badgeColor && (
                <span
                  className={`absolute top-4 right-4 ${badgeColor} text-white text-sm font-bold px-3 py-1 rounded-lg`}
                >
                  {producto.estado.nombre}
                </span>
              )}
            </div>

            {/* Info */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                {producto.nombre}
              </h2>

              {producto.precio > 0 && (
                <p className="text-3xl font-bold text-primary mb-6">
                  ${Number(producto.precio).toFixed(2)}
                </p>
              )}

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Layers size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Categoría</p>
                    <p className="font-medium text-foreground">
                      {producto.categoria?.nombre}
                    </p>
                  </div>
                </div>

                {badgeColor && (
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Tag size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Estado</p>
                      <p className="font-medium text-foreground">
                        {producto.estado?.nombre}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {producto.descripcion && (
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    Descripción
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {producto.descripcion}
                  </p>
                </div>
              )}

              <div className="mt-8">
                <Link
                  to="/contacto"
                  className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Consultar por este producto
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
