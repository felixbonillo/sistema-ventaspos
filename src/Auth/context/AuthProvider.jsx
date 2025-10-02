import React, { createContext } from 'react';
import { useAuth } from '@/Auth/hooks/useAuth'; // Importamos la lógica del hook

// 1. Creación del Contexto
const AuthContext = createContext(null);

// 2. Proveedor del Contexto
export const AuthProvider = ({ children }) => {
    const auth = useAuth(); // Toda la lógica viene del Custom Hook

    return (
        <AuthContext.Provider value={auth}>
            {children}
        </AuthContext.Provider>
    );
};