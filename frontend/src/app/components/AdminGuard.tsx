import { Navigate } from "react-router-dom";
import EstadisticasPage from "../pages/EstadisticasPage";

export default function AdminGuard() {
  const raw = localStorage.getItem('user');

  if (raw) {
    try {
      const user = JSON.parse(raw);
      const roles = user.roles || [];
      if (roles.includes("Administrador")) {
        return <EstadisticasPage />;
      }
    } catch (e) {
      // JSON inválido: redirigir como si no hubiera sesión
    }
    return <Navigate to="/" replace />;
  }

  return <Navigate to="/login" replace />;
}
