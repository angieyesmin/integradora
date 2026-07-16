import { NavLink, Outlet } from "react-router-dom";

import { useAuth } from "../shared/hooks/useAuth";

export default function TechnicianLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="technician-layout">
      <aside className="technician-sidebar">
        <h2>SoliTech</h2>

        <p>
          {user?.fullName}
        </p>

        <nav>
          <NavLink to="/tecnico/inicio">
            Inicio
          </NavLink>

          <NavLink to="/tecnico/tickets">
            Tickets asignados
          </NavLink>

          <NavLink to="/tecnico/historial">
            Historial
          </NavLink>
        </nav>

        <button
          type="button"
          onClick={logout}
        >
          Cerrar sesión
        </button>
      </aside>

      <main className="technician-content">
        <Outlet />
      </main>
    </div>
  );
}