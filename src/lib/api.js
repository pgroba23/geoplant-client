const API_BASE = import.meta.env.VITE_API_URL;

export async function fetchApi(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, options);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: "Error de red" }));
    throw new Error(error.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export function getCategorias() {
  return fetchApi("/categorias");
}

export function getProductos({ page = 1, limit = 9, categoria } = {}) {
  const params = new URLSearchParams({ page, limit });
  if (categoria) params.set("categoria", categoria);
  return fetchApi(`/productos?${params}`);
}

export function getProducto(id) {
  return fetchApi(`/productos/${id}`);
}
