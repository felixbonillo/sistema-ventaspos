// src/layout/MainLayout.jsx (Antes DashboardLayout.jsx)

import React, { useState } from "react";
import { Outlet } from "react-router-dom"; // 👈 IMPORTANTE: Para renderizar rutas anidadas
import Sidebar from "@/components/organism/Sidebar/Sidebar"; // Verifica esta ruta
import { FaCube, FaUsers, FaChartPie, FaShoppingCart, FaDollarSign, FaBars } from "react-icons/fa";

// Definicion centralizada de los items de navegacion (MANTENER)
const navItems = [
    { id: "inventory", name: "Inventario", path: "/inventory", icon: FaCube, roles: ["admin", "seller"] },
    { id: "sales", name: "Punto de Venta", path: "/sales", icon: FaShoppingCart, roles: ["admin", "seller"] },
    { id: "clients", name: "Clientes", path: "/clients", icon: FaUsers, roles: ["admin"] },
    { id: "reports", name: "Reportes", path: "/reports", icon: FaChartPie, roles: ["admin"] },
    { id: "currency", name: "Tasa BCV", path: "/currency", icon: FaDollarSign, roles: ["admin"] },
];

function MainLayout({ userRole, onLogout }) {
    // Solo necesitamos el estado del Sidebar para móvil
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* 1. Sidebar */}
            <Sidebar
                userRole={userRole}
                onLogout={onLogout}
                navItems={navItems}
                isSidebarOpen={isSidebarOpen}
                toggleSidebar={toggleSidebar}
            />

            {/* 2. Overlay para móviles */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={toggleSidebar}></div>
            )}

            {/* 3. Contenido principal */}
            <div className="flex-1 flex flex-col overflow-auto">

                {/* Encabezado: Simplificado, ahora solo muestra el rol y el botón de menú */}
                <header className="bg-white shadow p-4 flex justify-between items-center sticky top-0 z-10">
                    <button className="lg:hidden text-gray-600 mr-4" onClick={toggleSidebar}>
                        <FaBars className="text-2xl" />
                    </button>
                    {/* El título de la página ahora se gestionará dentro de cada módulo si es necesario */}
                    <h2 className="text-2xl font-semibold text-gray-800">
                        Bienvenido
                    </h2>
                    <div className="text-lg text-gray-600">
                        Rol: <span className="font-bold capitalize">{userRole}</span>
                    </div>
                </header>

                {/* Área de contenido de módulos */}
                <main className="flex-1 p-6">
                    <Outlet /> {/* 👈 AQUÍ se renderiza el componente de la ruta activa (InventoryModule, SalesModule, etc.) */}
                </main>
            </div>
        </div>
    );
}

export default MainLayout;