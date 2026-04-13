/* eslint-disable react/prop-types */
import { Navigate } from "react-router-dom";

import { useAuth } from "@/Context/AuthContext";

function RoleGuard({ allowedRoles, children }) {
  const { loading, hasRole } = useAuth();
  if (loading) return <div className="p-6 text-sm text-muted-foreground">Validating permissions...</div>;
  if (!hasRole(allowedRoles)) return <Navigate to="/dashboard" replace />;
  return children;
}

export default RoleGuard;
