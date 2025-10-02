import { useContext } from "react";
import { AuthContext } from "@/Auth/context/AuthProvider"; // 👈 Importamos el Contexto

/**
 * Custom Hook para consumir el contexto de autenticación.
 * 💡 Incluye una validación para asegurar que se usa dentro del AuthProvider.
 */
export const useAuthContext = () => {
  const context = useContext(AuthContext);

  // Si el componente no está envuelto en el <AuthProvider>, lanzamos un error.
  if (!context) {
    throw new Error("useAuthContext debe usarse dentro de un AuthProvider");
  }

  return context;
};
