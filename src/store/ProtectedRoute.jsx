import { AuthContext } from "../log/Auth";
import { useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const rot = useContext(AuthContext);
  if (!rot) return <NavLink to={"/"} replace />;

  return <Outlet />;
}
