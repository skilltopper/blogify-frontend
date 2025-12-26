import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const location = useLocation();

  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem("blogify-user"));

  const authRoutes = ["/login", "/create-account"];

  // 1️⃣ User NOT logged in → protect private routes
  if (!user && !authRoutes.includes(location.pathname)) {
    return <Navigate to="/login" replace />;
  }

  // 2️⃣ User logged in → block login/create-account
  if (user && authRoutes.includes(location.pathname)) {
    return <Navigate to="/" replace />;
  }

  // 3️⃣ Allow route
  return children;
}
