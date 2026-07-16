import {
  Navigate,
  Outlet,
} from "react-router-dom";

import type { UserRole } from "../shared/types";
import { DEFAULT_ROUTE_BY_ROLE } from "../shared/constants/role.constants";
import { useAuth } from "../shared/hooks/useAuth";

interface RoleRouteProps {
  allowedRoles: UserRole[];
}

export default function RoleRoute({
  allowedRoles,
}: RoleRouteProps) {
  const {
    user,
    isLoading,
    isAuthenticated,
  } = useAuth();

  if (isLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
        }}
      >
        <p>Verificando permisos...</p>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  if (!allowedRoles.includes(user.role)) {
    return (
      <Navigate
        to={DEFAULT_ROUTE_BY_ROLE[user.role]}
        replace
      />
    );
  }

  return <Outlet />;
}