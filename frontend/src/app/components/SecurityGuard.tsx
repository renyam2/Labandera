import { Navigate } from "react-router-dom";
import SecurityPage from "../pages/SecurityPage";

export default function SecurityGuard() {
  const raw = localStorage.getItem('token');

  if (!raw) {
    return <Navigate to="/login" replace />;
  }

  return <SecurityPage />;
}
