import React from 'react';

// Mapeo de variantes de diseño. Para centralizar los colores.
const variantStyles = {
    primary: "bg-blue-600 hover:bg-blue-700", // Para acciones principales (Guardar, Editar)
    success: "bg-green-600 hover:bg-green-700", // Para "Añadir"
    warning: "bg-yellow-500 hover:bg-yellow-600", // Para "Importar" o alertas
    danger: "bg-red-500 hover:bg-red-600", // Para "Eliminar"
    info: "bg-indigo-600 hover:bg-indigo-700", // Para acciones informativas (Exportar Excel)
    default: "bg-gray-500 hover:bg-gray-600", // Para "Cancelar"
};

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
    const baseStyle = "px-4 py-2 text-white rounded transition-colors duration-200";

    // Si la variante no existe, usamos 'primary' o 'default'.
    const style = variantStyles[variant] || variantStyles.primary;

    return (
        <button
            onClick={onClick}
            className={`${baseStyle} ${style} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;