const STORAGE_KEY = "amg_auth_session";
const SHARED_PASSWORD = "amgsenhasegura";

export type AuthUser = {
  username: "ana" | "anthony";
  name: string;
};

const MOCK_USERS: AuthUser[] = [
  { username: "ana", name: "Ana" },
  { username: "anthony", name: "Anthony" },
];

type Session = {
  user: AuthUser;
  loggedInAt: string;
};

export function findUser(username: string): AuthUser | undefined {
  return MOCK_USERS.find(
    (u) => u.username === username.trim().toLowerCase()
  );
}

type Listener = () => void;
const listeners = new Set<Listener>();
const emitChange = () => listeners.forEach((listener) => listener());

export function login(username: string, password: string): AuthUser | null {
  const user = findUser(username);
  if (!user || password !== SHARED_PASSWORD) return null;

  const session: Session = { user, loggedInAt: new Date().toISOString() };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  emitChange();
  return user;
}

export function logout(): void {
  window.localStorage.removeItem(STORAGE_KEY);
  emitChange();
}

// Cached by raw localStorage value so `useSyncExternalStore` gets a stable
// reference across calls when the underlying data hasn't changed.
let cachedRaw: string | null = null;
let cachedSession: Session | null = null;

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedSession;
  cachedRaw = raw;

  try {
    const parsed = raw ? (JSON.parse(raw) as Session) : null;
    cachedSession = parsed?.user?.username ? parsed : null;
  } catch {
    cachedSession = null;
  }
  return cachedSession;
}

export function isAuthenticated(): boolean {
  return getSession() !== null;
}

/** Subscribes to auth session changes, for use with `useSyncExternalStore`. */
export function subscribeToSession(listener: Listener): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function getSessionServerSnapshot(): Session | null {
  return null;
}
