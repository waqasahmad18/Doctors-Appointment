import { createContext, useContext, useEffect, useState } from "react";
import {
  adminApiRequest,
  getAdminToken,
  setAdminToken,
} from "../utils/adminApi";

const AdminAuthContext = createContext(null);

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("admin");
    const token = getAdminToken();
    if (stored && token) {
      try {
        setAdmin(JSON.parse(stored));
      } catch {
        setAdminToken(null);
        localStorage.removeItem("admin");
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const data = await adminApiRequest("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    setAdminToken(data.token);
    localStorage.setItem("admin", JSON.stringify(data.admin));
    setAdmin(data.admin);
    return data;
  };

  const logout = () => {
    setAdminToken(null);
    localStorage.removeItem("admin");
    setAdmin(null);
  };

  return (
    <AdminAuthContext.Provider
      value={{ admin, loading, login, logout, isAdmin: !!admin }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider");
  }
  return ctx;
};
