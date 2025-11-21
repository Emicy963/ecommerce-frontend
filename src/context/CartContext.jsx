import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import api, { getErrorMessage } from "../services/api";
import { useAuth } from "./AuthContext";

// Criar o contexto do carrinho
const CartContext = createContext(null)

// Hook customizado para usar o contexto
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart deve ser usado dentro de CartProvider");
    }
    return context;
};

// FUNÇÕES AUXILIARES
/**
 * Gerar código único para carrinho anônimo
 * @returns {string} - Código do carrinho (11 caracteres)
 */
const generateCartCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let code = '';
    for (let i = 0; i < 11, i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));        
    }
    return code;
};
