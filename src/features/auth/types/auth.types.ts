import type { AuthUser } from "../../../shared/types";

export interface LoginCredentials {
  email: string;
  password: string;
  rememberSession: boolean;
}

export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthSession {
  user: AuthUser;
  token: string;
}

export interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (
    credentials: LoginCredentials,
  ) => Promise<AuthUser>;

  register: (
    data: RegisterData,
  ) => Promise<void>;

  logout: () => void;
}