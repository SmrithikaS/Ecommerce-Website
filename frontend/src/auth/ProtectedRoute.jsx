import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ children, admin = false }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  const isAdmin = !!(user?.is_staff || user?.role === "admin");
  if (admin && !isAdmin) return <Navigate to="/" replace />;

  return children;
}
