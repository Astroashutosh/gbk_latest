import { Navigate, Outlet } from "react-router";
import useAuthStore from "../../../store/authStore";

function PublicRoute() {
  const { isAuthenticated } = useAuthStore();

  return !isAuthenticated ? <Outlet /> : <Navigate to="/dashboard" replace />;
}

export default PublicRoute;