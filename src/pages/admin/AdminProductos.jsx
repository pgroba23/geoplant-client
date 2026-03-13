import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { getCategorias, getProductos } from "@/lib/api";
import Pagination from "@/components/products/Pagination";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";

const API_UPLOADS = import.meta.env.VITE_UPLOADS_URL;

export default function AdminProductos() {
  const { authFetch, user } = useAuth();
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    getCategorias().then(setCategorias).catch(console.error);
  }, []);

  const fetchData = useCallback(() => {
    setLoading(true);
    getProductos({ page, limit: 10 })
      .then((res) => {
        setProductos(res.data);
        setPagination(res.pagination);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [page]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDelete = async (id, nombre) => {
    if (!window.confirm(`¿Eliminar "${nombre}"?`)) return;
    setDeleting(id);
    try {
      const res = await authFetch(`/admin/productos/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Error al eliminar");
      fetchData();
    } catch (err) {
      alert(err.message);
    } finally {
      setDeleting(null);
    }
  };

  const getCatName = (id) => categorias.find((c) => c.id === id)?.nombre || "";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Productos</h1>
          <p className="text-sm text-muted-foreground">
            {pagination.total} producto{pagination.total !== 1 ? "s" : ""} ·
            Sesión: {user?.usuario}
          </p>
        </div>
        <Link
          to="/admin/productos/nuevo"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus size={18} /> Nuevo
        </Link>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 size={32} className="animate-spin text-primary" />
        </div>
      ) : (
        <>
          <div className="overflow-x-auto border border-border rounded-xl">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Imagen
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Nombre
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">
                    Categoría
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">
                    Estado
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {productos.map((p) => (
                  <tr key={p.id} className="hover:bg-muted/50">
                    <td className="px-4 py-3">
                      <img
                        src={`${API_UPLOADS}/${p.nombreArchivo}`}
                        alt={p.nombre}
                        className="w-12 h-12 rounded-md object-cover bg-muted"
                        onError={(e) => {
                          e.target.src = "/images/home-foto2.jpg";
                        }}
                      />
                    </td>
                    <td className="px-4 py-3 font-medium text-foreground">
                      {p.nombre}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                      {getCatName(p.categoriaId)}
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      {p.estado?.nombre && p.estado.nombre !== "Ninguno" && (
                        <span
                          className={`text-xs font-bold px-2 py-0.5 rounded ${
                            p.estado.nombre === "Oferta"
                              ? "bg-red-100 text-red-600"
                              : "bg-green-100 text-green-600"
                          }`}
                        >
                          {p.estado.nombre}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/productos/${p.id}/editar`}
                          className="p-2 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                          title="Editar"
                        >
                          <Pencil size={16} />
                        </Link>
                        <button
                          onClick={() => handleDelete(p.id, p.nombre)}
                          disabled={deleting === p.id}
                          className="p-2 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-50"
                          title="Eliminar"
                        >
                          {deleting === p.id ? (
                            <Loader2 size={16} className="animate-spin" />
                          ) : (
                            <Trash2 size={16} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            page={pagination.page}
            pages={pagination.pages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
