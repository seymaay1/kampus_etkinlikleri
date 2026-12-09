import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import * as authService from "../api/auth-service";
import { TOKEN_KEY, getStatus } from "../api/client";
import type { User } from "../types/user";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Token varsa /auth/me cevabı gelene kadar loading
  const [loading, setLoading] = useState(
    () => localStorage.getItem(TOKEN_KEY) !== null
  );

  // Sayfa açılınca: token varsa kullanıcıyı geri yükle
  useEffect(() => {
    if (localStorage.getItem(TOKEN_KEY) === null) return;
    let cancelled = false;
    authService
      .getCurrentUser()
      .then((u) => {
        if (!cancelled) setUser(u);
      })
      .catch((err) => {
        // 401: token süresi dolmuş ya da bozuk
        if (getStatus(err) === 401) localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function login(email: string, password: string) {
    const { token, user: u } = await authService.login(email, password);
    localStorage.setItem(TOKEN_KEY, token);
    setUser(u);
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (value === null) throw new Error("AuthProvider yok");
  return value;
}