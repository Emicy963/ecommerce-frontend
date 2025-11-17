import { createContext, useContext, useState, useEffect } from "react";

// Criar o contexto de autenticação
const AuthContext = createContext(null);

// Hook customizado para usar o contexto
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth deve ser usado dentro de AuthProvider');
    }
    return context;
};


