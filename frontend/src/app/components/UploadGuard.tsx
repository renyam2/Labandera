import { Navigate, useNavigate } from "react-router-dom";
import UploadPage from "../pages/UploadPage";

export default function UploadGuard() {
  const navigate = useNavigate();
  const raw = localStorage.getItem('user');

  if (raw) {
    try {
      const user = JSON.parse(raw);
      const roles = user.roles || [];
      if (roles.includes("Administrador") || roles.includes("Editor")) {
        return <UploadPage onBack={() => navigate("/")} onPublish={() => navigate("/")} />;
      }
    } catch (e) {
      // JSON inválido: redirigir como si no hubiera sesión
    }
    return <Navigate to="/" replace />;
  }

  return <Navigate to="/login" replace />;
}
