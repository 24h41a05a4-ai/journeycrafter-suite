import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { DEMO_ACCOUNTS, type Role } from "./roles";

const STORAGE_KEY = "ztap.session";

export type SessionUser = {
  email: string;
  name: string;
  role: Role;
  id: string;
  mfaVerified: boolean;
  signedInAt: string;
};

type AuthValue = {
  user: SessionUser | null;
  hydrated: boolean;
  signIn: (email: string, role?: Role) => SessionUser;
  signOut: () => void;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw) as SessionUser);
    } catch {
      /* ignore malformed demo session */
    }
    setHydrated(true);
  }, []);

  const signIn = useCallback((email: string, role?: Role) => {
    const match =
      DEMO_ACCOUNTS.find((a) => a.email.toLowerCase() === email.trim().toLowerCase()) ??
      DEMO_ACCOUNTS.find((a) => a.role === role) ??
      DEMO_ACCOUNTS[0]!;

    const next: SessionUser = {
      email: match.email,
      name: match.name,
      role: role ?? match.role,
      id: match.id,
      mfaVerified: true,
      signedInAt: new Date().toISOString(),
    };
    setUser(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return next;
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({ user, hydrated, signIn, signOut }),
    [user, hydrated, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
