import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

import UserLayout from "../layouts/UserLayout";
import TechnicianLayout from "../layouts/TechnicianLayout";
import AdminLayout from "../layouts/AdminLayout";

import UserHomePage from "../features/tickets/pages/UserHomePage";
import TechnicianDashboardPage from "../features/tickets/pages/TechnicianDashboardPage";
import AdminDashboardPage from "../features/tickets/pages/AdminDashboardPage";

import Login from "../features/auth/pages/Login";
import Register from "../features/auth/pages/Register";

import { useAuth } from "../shared/hooks/useAuth";
import { DEFAULT_ROUTE_BY_ROLE } from "../shared/constants/role.constants";

function InitialRoute() {
  const {
    user,
    isAuthenticated,
    isLoading,
  } = useAuth();

  if (isLoading) {
    return <p>Verificando sesión...</p>;
  }

  if (isAuthenticated && user) {
    return (
      <Navigate
        to={DEFAULT_ROUTE_BY_ROLE[user.role]}
        replace
      />
    );
  }

  return <Login />;
}

export default function AppRouter() {
  return (
    <Routes>
      <Route
        path="/"
        element={<InitialRoute />}
      />

      <Route
        path="/registro"
        element={<Register />}
      />

      <Route element={<ProtectedRoute />}>
        <Route
          element={
            <RoleRoute allowedRoles={["USUARIO"]} />
          }
        >
          <Route
            path="/usuario"
            element={<UserLayout />}
          >
            <Route
              index
              element={
                <Navigate
                  to="inicio"
                  replace
                />
              }
            />

            <Route
              path="inicio"
              element={<UserHomePage />}
            />
          </Route>
        </Route>

        <Route
          element={
            <RoleRoute allowedRoles={["TECNICO"]} />
          }
        >
          <Route
            path="/tecnico"
            element={<TechnicianLayout />}
          >
            <Route
              index
              element={
                <Navigate
                  to="inicio"
                  replace
                />
              }
            />

            <Route
              path="inicio"
              element={
                <TechnicianDashboardPage />
              }
            />
          </Route>
        </Route>

        <Route
          element={
            <RoleRoute
              allowedRoles={["ADMINISTRADOR"]}
            />
          }
        >
          <Route
            path="/admin"
            element={<AdminLayout />}
          >
            <Route
              index
              element={
                <Navigate
                  to="inicio"
                  replace
                />
              }
            />

            <Route
              path="inicio"
              element={<AdminDashboardPage />}
            />
          </Route>
        </Route>
      </Route>

      <Route
        path="*"
        element={
          <Navigate
            to="/"
            replace
          />
        }
      />
    </Routes>
  );
}