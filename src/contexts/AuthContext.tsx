"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  clearSession,
  getSession,
  getUserById,
  loginAdmin as svcLoginAdmin,
  loginUser as svcLoginUser,
  registerUser as svcRegisterUser,
  setSession,
  toPublicUser,
  updateUserProfile as svcUpdateProfile,
  type RegisterInput,
} from "@/lib/auth/auth-service";
import { initializeStorage, subscribe } from "@/lib/storage/db";
import type { PublicUser, UserRole } from "@/types";

const ADMIN_USER: PublicUser = {
  id: "usr-admin",
  fullName: "BLAJAR.YOK Admin",
  email: "admin@blajaryok.local",
  role: "admin",
  accountStatus: "active",
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

interface AuthContextValue {
  ready: boolean;
  user: PublicUser | null;
  role: UserRole | null;
  isStudent: boolean;
  isAdmin: boolean;
  loginStudent: (email: string, password: string, remember: boolean) => { ok: boolean; error?: string };
  loginAdmin: (username: string, password: string, remember: boolean) => { ok: boolean; error?: string };
  registerStudent: (input: RegisterInput, remember: boolean) => { ok: boolean; error?: string };
  updateProfile: (patch: Partial<Pick<PublicUser, "fullName" | "email" | "phoneNumber">>) => { ok: boolean; error?: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<PublicUser | null>(null);
  const [usersVersion, setUsersVersion] = useState(0);

  // Restore session + seed demo storage on first client mount.
  useEffect(() => {
    initializeStorage();
    const session = getSession();
    if (session) {
      if (session.role === "admin") {
        setUser(ADMIN_USER);
      } else {
        const found = getUserById(session.userId);
        if (found && found.accountStatus === "active") {
          setUser(toPublicUser(found));
        } else {
          clearSession(); // user was deleted or deactivated
        }
      }
    }
    setReady(true);
  }, []);

  // Keep the logged-in user in sync with the users collection
  // (admin edits, deactivation, profile updates).
  useEffect(() => {
    const unsub = subscribe("users", () => setUsersVersion((v) => v + 1));
    return unsub;
  }, []);

  useEffect(() => {
    if (!ready || usersVersion === 0) return;
    const session = getSession();
    if (!session || session.role === "admin") return;
    const fresh = getUserById(session.userId);
    if (!fresh || fresh.accountStatus === "inactive") {
      clearSession();
      setUser(null);
    } else {
      setUser(toPublicUser(fresh));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usersVersion]);

  const persistSession = useCallback((u: PublicUser, remember: boolean) => {
    setSession(
      { userId: u.id, role: u.role, createdAt: new Date().toISOString() },
      remember,
    );
    setUser(u);
  }, []);

  const loginStudent = useCallback(
    (email: string, password: string, remember: boolean) => {
      const res = svcLoginUser(email, password);
      if (res.ok) persistSession(res.user, remember);
      return res.ok ? { ok: true as const } : { ok: false as const, error: res.error };
    },
    [persistSession],
  );

  const loginAdminFn = useCallback(
    (username: string, password: string, remember: boolean) => {
      const res = svcLoginAdmin(username, password);
      if (res.ok) persistSession(ADMIN_USER, remember);
      return res.ok ? { ok: true as const } : { ok: false as const, error: res.error };
    },
    [persistSession],
  );

  const registerStudent = useCallback(
    (input: RegisterInput, remember: boolean) => {
      const res = svcRegisterUser(input);
      if (res.ok) persistSession(res.user, remember);
      return res.ok ? { ok: true as const } : { ok: false as const, error: res.error };
    },
    [persistSession],
  );

  const updateProfile = useCallback(
    (patch: Partial<Pick<PublicUser, "fullName" | "email" | "phoneNumber">>) => {
      if (!user || user.role !== "student") {
        return { ok: false as const, error: "Kamu harus masuk sebagai siswa." };
      }
      const res = svcUpdateProfile(user.id, patch);
      if (res.ok) setUser(res.user);
      return res.ok ? { ok: true as const } : { ok: false as const, error: res.error };
    },
    [user],
  );

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      ready,
      user,
      role: user?.role ?? null,
      isStudent: user?.role === "student",
      isAdmin: user?.role === "admin",
      loginStudent,
      loginAdmin: loginAdminFn,
      registerStudent,
      updateProfile,
      logout,
    }),
    [ready, user, loginStudent, loginAdminFn, registerStudent, updateProfile, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
