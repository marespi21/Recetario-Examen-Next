// Guarda el estado de login en localStorage (requerido por el simulacro)

export type StoredAuth = {
  loggedIn: boolean;
  email: string;
  name: string;
  role: "admin" | "user";
};

const STORAGE_KEY = "recetario-auth";

export function saveAuthToStorage(data: StoredAuth) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); //para que la sesion mantenga iniciada 
}

export function clearAuthStorage() { // cuando se cierra sesión 
  localStorage.removeItem(STORAGE_KEY);
}

export function getAuthFromStorage(): StoredAuth | null {
  if (typeof window === "undefined") return null; 
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredAuth;
  } catch {
    return null;
  }
}
