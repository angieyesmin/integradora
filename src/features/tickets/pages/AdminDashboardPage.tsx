import { useAuth } from "../../../shared/hooks/useAuth";

export default function AdminDashboardPage() {
  const { user } = useAuth();

  return (
    <section>
      <h1>
        Dashboard administrativo
      </h1>

      <p>
        Bienvenido, {user?.fullName}.
      </p>
    </section>
  );
}