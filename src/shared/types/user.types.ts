export type UserRole =
  | "USUARIO"
  | "TECNICO"
  | "ADMINISTRADOR";

export type UserStatus =
  | "PENDIENTE_VERIFICACION"
  | "ACTIVO"
  | "INACTIVO"
  | "BLOQUEADO";

export interface User {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AuthUser {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
}