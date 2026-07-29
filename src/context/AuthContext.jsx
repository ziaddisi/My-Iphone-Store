import { createContext, useContext, useEffect, useMemo } from "react";
import useAuthStore from "../store/authStore";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};

function AuthProvider({ children }) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const refreshToken = useAuthStore((state) => state.refreshToken);
  const user = useAuthStore((state) => state.user);
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);

  useEffect(() => {
    const handleExpired = () => {
      clearSession();
      if (window.location.pathname !== "/login") {
        window.location.assign("/login?reason=session-expired");
      }
    };

    window.addEventListener("auth:expired", handleExpired);
    return () => window.removeEventListener("auth:expired", handleExpired);
  }, [clearSession]);

  const login = (data, fallbackEmail = "") => {
    const nextAccessToken = data?.accessToken || data?.token;
    if (!nextAccessToken) throw new Error("Login response has no access token");

    setSession({
      accessToken: nextAccessToken,
      refreshToken: data?.refreshToken || null,
      user: data?.user || { email: fallbackEmail },
    });
  };

  const logout = () => clearSession();

  const value = useMemo(
    () => ({
      token: accessToken,
      accessToken,
      refreshToken,
      user,
      isAuthenticated: Boolean(accessToken),
      login,
      logout,
      setSession,
    }),
    [accessToken, refreshToken, user, setSession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
