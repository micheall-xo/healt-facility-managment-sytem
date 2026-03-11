import { createContext, startTransition, useContext, useEffect, useState } from "react";
import api from "../lib/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      try {
        const { data } = await api.get("/auth/session");

        if (isMounted) {
          startTransition(() => {
            setUser(data.user);
          });
        }
      } catch (_error) {
        if (isMounted) {
          startTransition(() => {
            setUser(null);
          });
        }
      } finally {
        if (isMounted) {
          setIsCheckingSession(false);
        }
      }
    }

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  async function login(credentials) {
    const { data } = await api.post("/auth/login", credentials);

    startTransition(() => {
      setUser(data.user);
    });

    return data.user;
  }

  async function logout() {
    await api.post("/auth/logout");

    startTransition(() => {
      setUser(null);
    });
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isCheckingSession,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
