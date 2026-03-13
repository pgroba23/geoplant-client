import { useState, useEffect, useCallback } from "react";
import { getCategorias, getProductos } from "@/lib/api";
import ProductCard from "@/components/products/ProductCard";
import CategoryFilter from "@/components/products/CategoryFilter";
import Pagination from "@/components/products/Pagination";
import { Loader2 } from "lucide-react";

export default function Productos() {
  const [categorias, setCategorias] = useState([]);
  const [productos, setProductos] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [selectedCat, setSelectedCat] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCategorias()
      .then(setCategorias)
      .catch((e) => console.error("Error cargando categorías:", e));
  }, []);

  const fetchProductos = useCallback(() => {
    setLoading(true);
    setError(null);
    getProductos({ page, limit: 9, categoria: selectedCat })
      .then((res) => {
        setProductos(res.data);
        setPagination(res.pagination);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [page, selectedCat]);

  useEffect(() => {
    fetchProductos();
  }, [fetchProductos]);

  const handleCategoryChange = (catId) => {
    setSelectedCat(catId);
    setPage(1);
  };

  return (
    <>
      {/* Banner */}
      <section className="bg-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white">Productos</h1>
          <p className="text-white/80 mt-2">
            Más de 145 variedades de plantines
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category filter */}
          <div className="mb-8">
            <CategoryFilter
              categorias={categorias}
              selected={selectedCat}
              onSelect={handleCategoryChange}
            />
          </div>

          {/* Results count */}
          <p className="text-sm text-muted-foreground mb-6">
            {pagination.total} producto{pagination.total !== 1 ? "s" : ""}{" "}
            encontrado{pagination.total !== 1 ? "s" : ""}
          </p>

          {/* Content area with fixed min-height to prevent layout shift */}
          <div className="min-h-[600px] relative">
            {/* Loading overlay */}
            <div
              className={`absolute inset-0 flex justify-center pt-20 z-10 transition-opacity duration-300 ${
                loading ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Loader2 size={32} className="animate-spin text-primary" />
            </div>

            {/* Error */}
            {error && !loading && (
              <div className="text-center py-20 text-destructive">
                <p>Error: {error}</p>
                <button
                  onClick={() => setPage(page)}
                  className="mt-4 px-4 py-2 bg-primary text-white rounded-lg text-sm"
                >
                  Reintentar
                </button>
              </div>
            )}

            {/* Product grid with fade-in */}
            <div
              className={`transition-opacity duration-500 ${
                loading ? "opacity-0" : "opacity-100"
              }`}
            >
              {!loading && !error && (
                <>
                  {productos.length === 0 ? (
                    <p className="text-center py-20 text-muted-foreground">
                      No se encontraron productos en esta categoría.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {productos.map((p) => (
                        <ProductCard key={p.id} producto={p} />
                      ))}
                    </div>
                  )}

                  <Pagination
                    page={pagination.page}
                    pages={pagination.pages}
                    onPageChange={setPage}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
