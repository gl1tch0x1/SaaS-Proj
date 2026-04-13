/* eslint-disable react/prop-types */
import React from "react";
import { signOut } from "firebase/auth";
import { onIdTokenChanged } from "firebase/auth";

import { auth } from "@/lib/firebaseClient";
import { apiClient } from "@/lib/apiClient";

const AuthContext = React.createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const unsub = onIdTokenChanged(auth, async (firebaseUser) => {
      try {
        if (!firebaseUser) {
          localStorage.removeItem("auth_token");
          setUser(null);
          setLoading(false);
          return;
        }

        const token = await firebaseUser.getIdToken();
        localStorage.setItem("auth_token", token);

        const profileResponse = await apiClient.get("/auth/me");
        setUser(profileResponse.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsub();
  }, []);

  React.useEffect(() => {
    if (!auth.currentUser) return undefined;
    // Force token refresh periodically to keep long sessions healthy
    const interval = window.setInterval(async () => {
      try {
        const token = await auth.currentUser.getIdToken(true);
        localStorage.setItem("auth_token", token);
      } catch {
        localStorage.removeItem("auth_token");
      }
    }, 45 * 60 * 1000);

    return () => window.clearInterval(interval);
  }, [user?.uid]);

  const value = React.useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      hasRole: (roles = []) => (user ? roles.includes(user.role) : false),
      logout: async () => {
        try {
          await apiClient.post("/auth/revoke-session", {});
        } catch {
          // Even if revoke fails, complete local logout.
        } finally {
          localStorage.removeItem("auth_token");
          await signOut(auth);
        }
      }
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
