import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../shared/hooks/useAuth";

export default function AdminLayout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>SoliTech</h2>

        <p>{user?.fullName}</p>

        <nav>
          <NavLink to="/admin/inicio">
            Dashboard
          </NavLink>

          <NavLink to="/admin/tickets">
            Gestión de tickets
          </NavLink>

          <NavLink to="/admin/usuarios">
            Usuarios
          </NavLink>

          <NavLink to="/admin/equipamiento">
            Equipamiento
          </NavLink>

          <NavLink to="/admin/reportes">
            Reportes
          </NavLink>
        </nav>

        <button
          type="button"
          onClick={handleLogout}
        >
          Cerrar sesión
        </button>
      </aside>

      <main className="admin-layout-content">
        <Outlet />
      </main>
    </div>
  );
}