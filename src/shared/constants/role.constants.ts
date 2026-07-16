import type { UserRole } from "../types";

export const USER_ROLE_LABELS: Record<
  UserRole,
  string
> = {
  USUARIO: "Usuario general",
  TECNICO: "Técnico de soporte",
  ADMINISTRADOR: "Administrador",
};

export const DEFAULT_ROUTE_BY_ROLE: Record<
  UserRole,
  string
> = {
  USUARIO: "/usuario/inicio",
  TECNICO: "/tecnico/inicio",
  ADMINISTRADOR: "/admin/inicio",
};