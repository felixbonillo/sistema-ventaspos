import React from 'react';

// Un Átomo solo se encarga de la presentación.
const Label = ({ htmlFor, text, className = '', ...props }) => {

    // Estilo base extraído de ProductFormModal
    const baseStyle = "block text-gray-700 text-sm font-bold mb-2";

    return (
        <label
            htmlFor={htmlFor}
            className={`${baseStyle} ${className}`}
            {...props}
        >
            {text}
        </label>
    );
};

export default Label;