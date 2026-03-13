import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import ScrollToTop from "@/components/ScrollToTop";
import Layout from "@/components/layout/Layout";
import ProtectedRoute from "@/components/admin/ProtectedRoute";
import Home from "@/pages/Home";
import QuienesSomos from "@/pages/QuienesSomos";
import Servicios from "@/pages/Servicios";
import Productos from "@/pages/Productos";
import Contacto from "@/pages/Contacto";
import ProductoDetalle from "@/pages/ProductoDetalle";
import NotFound from "@/pages/NotFound";
import Login from "@/pages/admin/Login";
import AdminProductos from "@/pages/admin/AdminProductos";
import AdminProductoForm from "@/pages/admin/AdminProductoForm";

export default function App() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/:id" element={<ProductoDetalle />} />
          <Route path="/contacto" element={<Contacto />} />

          {/* Admin */}
          <Route path="/admin/login" element={<Login />} />
          <Route
            path="/admin/productos"
            element={
              <ProtectedRoute>
                <AdminProductos />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/productos/nuevo"
            element={
              <ProtectedRoute>
                <AdminProductoForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/productos/:id/editar"
            element={
              <ProtectedRoute>
                <AdminProductoForm />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
