import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { AuthUser } from "../shared/types";

import type {
  AuthContextValue,
  LoginCredentials,
  RegisterData,
} from "../features/auth/types/auth.types";

import {
  clearStoredSession,
  getStoredSession,
  loginUser,
  registerUser,
} from "../features/auth/services/auth.service";

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthContext =
  createContext<AuthContextValue | null>(null);

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [user, setUser] =
    useState<AuthUser | null>(null);

  const [token, setToken] =
    useState<string | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  useEffect(() => {
    const storedSession = getStoredSession();

    if (storedSession) {
      setUser(storedSession.user);
      setToken(storedSession.token);
    }

    setIsLoading(false);
  }, []);

  const login = useCallback(
    async (
      credentials: LoginCredentials,
    ): Promise<AuthUser> => {
      const session = await loginUser(credentials);

      setUser(session.user);
      setToken(session.token);

      return session.user;
    },
    [],
  );

  const register = useCallback(
    async (data: RegisterData): Promise<void> => {
      await registerUser(data);
    },
    [],
  );

  const logout = useCallback(() => {
    clearStoredSession();

    setUser(null);
    setToken(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoading,
      login,
      register,
      logout,
    }),
    [
      user,
      token,
      isLoading,
      login,
      register,
      logout,
    ],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}