import { useAuth } from "../../../shared/hooks/useAuth";

export default function UserHomePage() {
  const { user } = useAuth();

  return (
    <section>
      <h1>
        Bienvenida, {user?.fullName}
      </h1>

      <p>
        Desde aquí puedes registrar y consultar
        tus incidencias.
      </p>
    </section>
  );
}