/* eslint-disable react/prop-types */
import { Navigate } from "react-router-dom";

import { useAuth } from "@/Context/AuthContext";

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="p-6 text-sm text-muted-foreground">Checking session...</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

export default ProtectedRoute;
