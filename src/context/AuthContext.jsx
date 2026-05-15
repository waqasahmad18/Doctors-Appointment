import React, { createContext, useContext, useEffect, useState } from "react";
import { apiRequest, getToken } from "../utils/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const saveSession = (token, userData) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const clearSession = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const loadProfile = async () => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const data = await apiRequest("/api/user/profile");
      setUser(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
    } catch {
      clearSession();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const cached = localStorage.getItem("user");
    if (cached) {
      try {
        setUser(JSON.parse(cached));
      } catch {
        localStorage.removeItem("user");
      }
    }
    loadProfile();
  }, []);

  const register = async (name, email, password) => {
    const data = await apiRequest("/api/user/register", {
      method: "POST",
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      }),
    });
    saveSession(data.token, data.user);
    return data;
  };

  const login = async (email, password) => {
    const data = await apiRequest("/api/user/login", {
      method: "POST",
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        password,
      }),
    });
    saveSession(data.token, data.user);
    return data;
  };

  const logout = () => clearSession();

  const updateProfile = async (profileData) => {
    const data = await apiRequest("/api/user/profile", {
      method: "PUT",
      body: JSON.stringify(profileData),
    });
    setUser(data.user);
    localStorage.setItem("user", JSON.stringify(data.user));
    return data;
  };

  const resetPassword = async (currentPassword, newPassword) => {
    const data = await apiRequest("/api/user/reset-password", {
      method: "PUT",
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        updateProfile,
        resetPassword,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};
