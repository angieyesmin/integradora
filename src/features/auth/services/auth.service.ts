import { MOCK_USERS, type MockUser } from "../../../mocks/auth.mock";
import type {
  AuthSession,
  LoginCredentials,
  RegisterData,
} from "../types/auth.types";

const SESSION_KEY = "solitech_session";
const REGISTERED_USERS_KEY = "solitech_registered_users";

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

function getRegisteredUsers(): MockUser[] {
  const storedUsers = localStorage.getItem(REGISTERED_USERS_KEY);

  if (!storedUsers) {
    return [];
  }

  try {
    return JSON.parse(storedUsers) as MockUser[];
  } catch {
    return [];
  }
}

function saveRegisteredUsers(users: MockUser[]): void {
  localStorage.setItem(
    REGISTERED_USERS_KEY,
    JSON.stringify(users),
  );
}

export function getStoredSession(): AuthSession | null {
  const session =
    localStorage.getItem(SESSION_KEY) ??
    sessionStorage.getItem(SESSION_KEY);

  if (!session) {
    return null;
  }

  try {
    return JSON.parse(session) as AuthSession;
  } catch {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);

    return null;
  }
}

export async function loginUser(
  credentials: LoginCredentials,
): Promise<AuthSession> {
  await delay(500);

  const normalizedEmail = credentials.email
    .trim()
    .toLowerCase();

  const allUsers = [
    ...MOCK_USERS,
    ...getRegisteredUsers(),
  ];

  const foundUser = allUsers.find(
    (user) =>
      user.email.toLowerCase() === normalizedEmail &&
      user.password === credentials.password,
  );

  if (!foundUser) {
    throw new Error(
      "El correo electrónico o la contraseña son incorrectos.",
    );
  }

  if (foundUser.status !== "ACTIVO") {
    throw new Error(
      "La cuenta no está activa. Contacta al administrador.",
    );
  }

  const session: AuthSession = {
    user: {
      id: foundUser.id,
      fullName: foundUser.fullName,
      email: foundUser.email,
      role: foundUser.role,
    },
    token: `mock-token-${foundUser.id}-${Date.now()}`,
  };

  if (credentials.rememberSession) {
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify(session),
    );

    sessionStorage.removeItem(SESSION_KEY);
  } else {
    sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify(session),
    );

    localStorage.removeItem(SESSION_KEY);
  }

  return session;
}

export async function registerUser(
  data: RegisterData,
): Promise<void> {
  await delay(500);

  const normalizedEmail = data.email
    .trim()
    .toLowerCase();

  if (!data.fullName.trim()) {
    throw new Error("Ingresa tu nombre completo.");
  }

  if (!normalizedEmail) {
    throw new Error("Ingresa un correo electrónico.");
  }

  if (!normalizedEmail.endsWith("@utcancun.edu.mx")) {
    throw new Error(
      "Debes utilizar un correo institucional de la UT Cancún.",
    );
  }

  if (data.password.length < 6) {
    throw new Error(
      "La contraseña debe contener al menos 6 caracteres.",
    );
  }

  if (data.password !== data.confirmPassword) {
    throw new Error("Las contraseñas no coinciden.");
  }

  const registeredUsers = getRegisteredUsers();

  const allUsers = [
    ...MOCK_USERS,
    ...registeredUsers,
  ];

  const emailAlreadyExists = allUsers.some(
    (user) =>
      user.email.toLowerCase() === normalizedEmail,
  );

  if (emailAlreadyExists) {
    throw new Error(
      "Ya existe una cuenta con este correo electrónico.",
    );
  }

  const highestId = allUsers.reduce(
    (maximumId, user) =>
      Math.max(maximumId, user.id),
    0,
  );

  const newUser: MockUser = {
    id: highestId + 1,
    fullName: data.fullName.trim(),
    email: normalizedEmail,
    password: data.password,
    role: "USUARIO",
    status: "ACTIVO",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  saveRegisteredUsers([
    ...registeredUsers,
    newUser,
  ]);
}

export function clearStoredSession(): void {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}