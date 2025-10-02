import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import InventoryPage from "@/pages/InventoryPage/index"
import LoginScreen from "@/Auth/screens/LoginScreen";

// --- Componente principal de la apllicacion: App ---
//Este es el componente principal que maneja el estado de la aplicacion

function App() {
  // 1° Estado de autenticacion global:
  // 'isAuthenticated' indica si el usuario esta logueado
  // 'userRole' guarda el rol del usuario ('admin' o 'seller')
  // Inicializamos estos estados intentado leerlos desde 'localStorage' para recordar la sesion

  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  ); //Convierte la cadena ´true´ a booleano
  const [userRole, setUserRole] = useState(
    localStorage.getItem("userRole") || null
  ); //Si no hay rol, es null

  // 2° useEffect: para persistencia de sension con localStorage
  //Cada vez que 'isAuthenticated' o 'userRole' cambien, actualizamos
  //Es ideal para efectos segundarios como interactuar con APIs o localStorage
  useEffect(() => {
    //Si el usuario esta autenticado, guardamos su estado y rol en localStorage

    if (isAuthenticated) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", userRole);
    } else {
      //Si el usuario no esta autenticado o acaba de cerrar sesion, limpiamos localStorage
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userRole");
    }
  }, [isAuthenticated, userRole]); //Array de dependencias: Este efecto se re-ejecutara cada vez que cambien estos estados

  // 3° Funcion handleLoginSuccess: Se pasa al LoginScreen para que el padre se entere del login
  const handleLoginSuccess = (role) => {
    setIsAuthenticated(true); //Actualiza el estado de autenticacion a true
    setUserRole(role); //Actualiza el rol del usuario
  };

  // 4° Funcion handleLogout: Se pasa al DashboardScreen para cerrar sesion
  const handleLogout = () => {
    setIsAuthenticated(false); //Actualiza el estado de autenticacion a false
    setUserRole(null); //Limpia el rol del usuario
  };

  // 5° Renderizado principal de app: Ahora con el router

  return (
    <Router>
      <Routes>

        {/* ------------------------------------------- */}
        {/* RUTAS SIN AUTENTICACIÓN           */}
        {/* ------------------------------------------- */}

        {/* Ruta de Login: autenticado, lo redirige al Dashboard (/) */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <LoginScreen onLoginSuccess={handleLoginSuccess} />
            )
          }
        />

        {/* ------------------------------------------- */}
        {/* RUTAS CON AUTENTICACIÓN          */}
        {/* ------------------------------------------- */}

        {/* El MainLayout actúa como el contenedor de las rutas protegidas */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              // Pasamos props de logout/rol al layout, que luego las pasa al Header/Sidebar
              <MainLayout userRole={userRole} onLogout={handleLogout} />
            ) : (
              // Si no está autenticado, cualquier ruta interna lo lleva al login
              <Navigate to="/login" replace />
            )
          }
        >
          {/* Ruta del Dashboard (Ruta principal "/") */}
          <Route
            index
            element={<div className="p-6"><h1 className="text-3xl font-bold">Dashboard (¡Próximo Sprint!)</h1></div>}
          />

          {/* Ruta del Módulo de Inventario (Ya refactorizado) */}
          <Route
            path="inventory"
            element={<InventoryPage userRole={userRole} />}
          />

          {/* Aquí se añadirán las rutas /sales, /users, etc. */}

        </Route>

        {/* ------------------------------------------- */}
        {/* RUTA 404 (Catch-All)          */}
        {/* ------------------------------------------- */}
        <Route path="*" element={<h1 className="p-6 text-3xl font-bold">404 - Página no encontrada</h1>} />

      </Routes>
    </Router>
  );
}

export default App; 
