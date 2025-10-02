import { useState, useEffect } from "react";
import { login, logout } from "@/services/authServices"; // Importamos el servicio

export const useAuth = () => {
  // 1. Estado inicial leído de localStorage
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );
  const [userRole, setUserRole] = useState(
    localStorage.getItem("userRole") || null
  );

  // 2. useEffect para persistencia de sesión
  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", userRole);
    } else {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userRole");
    }
  }, [isAuthenticated, userRole]);

  // 3. Función de Login del Módulo de Autenticación
  const handleLogin = async (username, password) => {
    try {
      const role = await login(username, password);
      setIsAuthenticated(true);
      setUserRole(role);
      return { success: true, role };
    } catch (error) {
      // Manejamos el error del servicio (credenciales inválidas)
      return { success: false, error: error.message };
    }
  };

  // 4. Función de Logout
  const handleLogout = async () => {
    await logout(); // Limpieza simulada del servicio
    setIsAuthenticated(false);
    setUserRole(null);
  };

  return {
    isAuthenticated,
    userRole,
    handleLogin,
    handleLogout,
  };
};
