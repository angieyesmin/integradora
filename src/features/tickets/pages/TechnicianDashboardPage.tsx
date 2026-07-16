import { useAuth } from "../../../shared/hooks/useAuth";

export default function TechnicianDashboardPage() {
  const { user } = useAuth();

  return (
    <section>
      <h1>
        Panel técnico
      </h1>

      <p>
        Bienvenido, {user?.fullName}.
      </p>
    </section>
  );
}