import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../shared/hooks/useAuth";

export default function UserLayout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="layout">
      <aside className="user-sidebar">
        <h2>SoliTech</h2>

        <p>{user?.fullName}</p>

        <nav>
          <NavLink to="/usuario/inicio">
            Inicio
          </NavLink>

          <NavLink to="/usuario/reportar">
            Reportar incidencia
          </NavLink>

          <NavLink to="/usuario/reportes">
            Mis reportes
          </NavLink>

          <NavLink to="/usuario/perfil">
            Perfil
          </NavLink>
        </nav>

        <button
          type="button"
          onClick={handleLogout}
        >
          Cerrar sesión
        </button>
      </aside>

      <main className="layout-content">
        <Outlet />
      </main>
    </div>
  );
}