import React from 'react';

// Un Átomo es 'Dumb' (tonto) y solo recibe props
const Input = ({ className = '', ...props }) => {
    // Clases base para el estilo del input en todo el sistema
    const baseStyle = "px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

    return (
        <input
            className={`${baseStyle} ${className}`}
            {...props}
        />
    );
};

export default Input;