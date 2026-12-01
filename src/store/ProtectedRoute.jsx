import { AuthContext } from "../log/Auth";
import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const { user } = useContext(AuthContext);

  if (!user) return <Navigate to="/" replace />;

  return <Outlet />;
}
