import React from "react";
import { NavLink } from "react-router-dom"; // Se mantiene la importación de NavLink

import { FaSignOutAlt } from "react-icons/fa";

// NOTA: Eliminamos activeSection y onNavigate de las props, 
// ya que NavLink se encarga de eso.
function Sidebar({
  userRole,
  onLogout,
  navItems,
  isSidebarOpen,
  toggleSidebar,
}) {

  return (
    <div className={`w-64 bg-gray-800 text-white flex flex-col h-screen p-4 shadow-lg 
        fixed inset-y-0 left-0 z-40 
        transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0 lg:shadow-lg lg:transform-none
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>

      {/* Botón de Cierre (Visible solo en móvil) */}
      <button
        className="absolute top-4 right-4 lg:hidden text-white text-2xl"
        onClick={toggleSidebar}
      >
        &times;
      </button>

      <div className="text-2xl font-bold text-center mb-8 text-blue-300">
        POS System
      </div>


      {/* Navegacion principal */}
      <nav className="flex-grow">
        <ul>
          {navItems.map(
            (item) =>
              item.roles.includes(userRole) && (
                <li key={item.path} className="mb-2">
                  <NavLink
                    to={item.path}
                    // 💡 Usamos la función callback que recibe {isActive}
                    className={({ isActive }) =>
                      `w-full flex items-center p-3 rounded-lg transition-colors duration-200 
                        ${isActive
                        ? "bg-blue-700 text-white font-semibold" // Estilo Activo
                        : "text-gray-400 hover:bg-gray-700" // Estilo Inactivo
                      }`
                    }
                    // Al hacer clic, solo cerramos el sidebar móvil, NavLink navega solo
                    onClick={toggleSidebar}
                  >
                    {item.icon && <item.icon className="mr-3 text-xl" />}
                    <span className="text-lg"> {item.name} </span>
                  </NavLink>
                </li>
              )
          )}
        </ul>
      </nav>

      {/* Botón Cerrar Sesión (Se mantiene con button, ya que no es navegación interna) */}
      <div className="mt-auto">
        <button
          onClick={() => {
            onLogout();
            toggleSidebar();
          }}
          className="w-full flex items-center p-3 rounded-lg bg-red-600 hover:bg-red-700 transition-colors duration-200"
        >
          <FaSignOutAlt className="mr-3 text-xl" />
          <span className="text-lg"> Cerrar Sesion</span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;