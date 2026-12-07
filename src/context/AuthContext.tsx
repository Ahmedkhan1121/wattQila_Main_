"use client";

import React, { createContext, useCallback, useContext } from "react";
import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";
import type { User } from "@/types";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string; user?: User }>;
  register: (name: string, email: string, phone: string, password: string) => Promise<{ success: boolean; error?: string; user?: User }>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<boolean>;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthStateProvider({ children }: { children: React.ReactNode }) {
  const { data: session, status, update } = useSession();
  const user = session?.user?.id ? (session.user as User) : null;

  const login = useCallback(async (email: string, password: string) => {
    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (!result || result.error) {
        return { success: false, error: "Invalid email or password" };
      }
      const refreshed = await update();
      const signedInUser = refreshed?.user?.id ? (refreshed.user as User) : undefined;
      return signedInUser
        ? { success: true, user: signedInUser }
        : { success: false, error: "Could not restore your session. Please try again." };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  }, [update]);

  const register = useCallback(async (name: string, email: string, phone: string, password: string) => {
    try {
      const response = await fetch("/api/account/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ name, email, phone, password }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        return { success: false, error: data.error || "Registration failed" };
      }

      // Auth.js Credentials deliberately does not persist user records; the
      // existing account store owns registration while Auth.js owns sign-in.
      const result = await signIn("credentials", { email, password, redirect: false });
      if (!result || result.error) {
        return { success: false, error: "Account created. Please sign in with your new account." };
      }
      const refreshed = await update();
      const registeredUser = refreshed?.user?.id ? (refreshed.user as User) : undefined;
      return registeredUser
        ? { success: true, user: registeredUser }
        : { success: false, error: "Account created. Please sign in with your new account." };
    } catch (error) {
      return { success: false, error: (error as Error).message };
    }
  }, [update]);

  const logout = useCallback(async () => {
    await signOut({ redirect: false });
  }, []);

  const updateProfile = useCallback(async (updates: Partial<User>) => {
    if (!user) return false;
    try {
      const response = await fetch("/api/account", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ id: user.id, updates }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) return false;
      await update();
      return true;
    } catch {
      return false;
    }
  }, [update, user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading: status === "loading",
        login,
        register,
        logout,
        updateProfile,
        isAuthenticated: !!user,
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AuthStateProvider>{children}</AuthStateProvider>
    </SessionProvider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
