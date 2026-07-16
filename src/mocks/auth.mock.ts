import type { User } from "../shared/types";

export interface MockUser extends User {
  password: string;
}

export const MOCK_USERS: MockUser[] = [
  {
    id: 1,
    fullName: "María López",
    email: "maria@utcancun.edu.mx",
    password: "123456",
    role: "USUARIO",
    status: "ACTIVO",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 2,
    fullName: "Carlos Hernández",
    email: "carlos.tecnico@utcancun.edu.mx",
    password: "123456",
    role: "TECNICO",
    status: "ACTIVO",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 3,
    fullName: "Administrador SoliTech",
    email: "admin@utcancun.edu.mx",
    password: "123456",
    role: "ADMINISTRADOR",
    status: "ACTIVO",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];