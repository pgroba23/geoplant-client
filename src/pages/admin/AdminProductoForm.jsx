import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { getCategorias, getProducto } from "@/lib/api";
import { Save, ArrowLeft, Upload, Loader2 } from "lucide-react";

const API_UPLOADS = import.meta.env.VITE_UPLOADS_URL;

const estados = [
  { id: 1, nombre: "Oferta" },
  { id: 2, nombre: "Nuevo" },
  { id: 3, nombre: "Ninguno" },
];

export default function AdminProductoForm() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { authFetch } = useAuth();

  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    descripcion: "",
    estadoId: "3",
    categoriaId: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCategorias().then(setCategorias).catch(console.error);
  }, []);

  useEffect(() => {
    if (!isEditing) return;
    let cancelled = false;
    getProducto(id)
      .then((p) => {
        if (cancelled) return;
        setForm({
          nombre: p.nombre,
          precio: p.precio || "",
          descripcion: p.descripcion || "",
          estadoId: String(p.estadoId),
          categoriaId: String(p.categoriaId),
        });
        setImagePreview(`${API_UPLOADS}/${p.nombreArchivo}`);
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
  }, [id, isEditing]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      const formData = new FormData();
      formData.append("nombre", form.nombre);
      formData.append("precio", form.precio || "0");
      formData.append("descripcion", form.descripcion);
      formData.append("estadoId", form.estadoId);
      formData.append("categoriaId", form.categoriaId);
      if (imageFile) formData.append("imagen", imageFile);

      const endpoint = isEditing
        ? `/admin/productos/${id}`
        : "/admin/productos";
      const method = isEditing ? "PUT" : "POST";

      const res = await authFetch(endpoint, { method, body: formData });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.errors?.join(", ") || data.error || "Error al guardar",
        );
      }

      navigate("/admin/productos");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 size={32} className="animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate("/admin/productos")}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft size={16} /> Volver a la lista
      </button>

      <h1 className="text-2xl font-bold text-foreground mb-6">
        {isEditing ? "Editar producto" : "Nuevo producto"}
      </h1>

      {error && (
        <div className="p-3 mb-6 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Nombre */}
        <div>
          <label
            htmlFor="nombre"
            className="block text-sm font-medium text-foreground mb-1"
          >
            Nombre *
          </label>
          <input
            id="nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 rounded-lg border border-input bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Categoría + Estado */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="categoriaId"
              className="block text-sm font-medium text-foreground mb-1"
            >
              Categoría *
            </label>
            <select
              id="categoriaId"
              name="categoriaId"
              value={form.categoriaId}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="">Seleccionar...</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="estadoId"
              className="block text-sm font-medium text-foreground mb-1"
            >
              Estado
            </label>
            <select
              id="estadoId"
              name="estadoId"
              value={form.estadoId}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {estados.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Precio */}
        <div>
          <label
            htmlFor="precio"
            className="block text-sm font-medium text-foreground mb-1"
          >
            Precio
          </label>
          <input
            id="precio"
            name="precio"
            type="number"
            step="0.01"
            min="0"
            value={form.precio}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-input bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            placeholder="0.00"
          />
        </div>

        {/* Descripción */}
        <div>
          <label
            htmlFor="descripcion"
            className="block text-sm font-medium text-foreground mb-1"
          >
            Descripción
          </label>
          <textarea
            id="descripcion"
            name="descripcion"
            rows={4}
            value={form.descripcion}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-input bg-white text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y"
          />
        </div>

        {/* Imagen */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Imagen {!isEditing && "*"}
          </label>
          <div className="flex items-start gap-4">
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-24 h-24 rounded-lg object-cover border border-border bg-muted"
                onError={(e) => {
                  e.target.src = "/images/home-foto2.jpg";
                }}
              />
            )}
            <label className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg p-6 cursor-pointer hover:border-primary/50 transition-colors">
              <Upload size={24} className="text-muted-foreground mb-2" />
              <span className="text-sm text-muted-foreground">
                {imageFile ? imageFile.name : "Click para seleccionar imagen"}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-60"
          >
            {saving ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Save size={18} />
            )}
            {saving ? "Guardando..." : "Guardar"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/productos")}
            className="px-6 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-muted transition-colors"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
