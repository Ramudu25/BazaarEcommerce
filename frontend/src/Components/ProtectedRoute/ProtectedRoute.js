import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const cookie=document.cookie
 
  const isAuthenticated =
    !!localStorage.getItem("token") ||cookie;

  // ✅ return proper JSX
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
