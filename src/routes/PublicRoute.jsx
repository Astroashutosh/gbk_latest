// import { Navigate, Outlet } from "react-router";
// import useAuthStore from "../store/authStore";

// function PublicRoute() {
//     const { isAuthenticated } = useAuthStore();

//     return !isAuthenticated ? <Outlet /> : <Navigate to="/account" replace />;
// }

// export default PublicRoute;



import { Outlet } from "react-router"
import Navbar from "../components/common/Navbar"

const PublicRoute = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

export default PublicRoute
