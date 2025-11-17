import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import api, { getErrorMessage } from "../services/api";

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

// PROVIDER DO CONTEXTO DE AUTENTICAÇÃO
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // VERIFICAR AUTENTICAÇÃO AO CARREGAR
    useEffect(() => {
        checkAuth();
    }, []);

    /**
   * Verificar se o usuário está autenticado
   * Busca dados do localStorage e valida token
   */
    const checkAuth = async () => {
        try {
            const token = localStorage.getItem('access_token');
            const userData = localStorage.getItem('user');

            if (token && userData) {
                // Tentar buscar perfil atualizado da API
                try {
                    const response = await api.get('/auth/profile/');
                    setUser(response.data);
                    setIsAuthenticated(true);
                } catch (error) {
                    // Se falhar, usar dados do localStorage
                    setUser(JSON.parse(userData));
                    setIsAuthenticated(true);
                }
            }
        } catch (error) {
            console.error('Erro ao verificar autenticação:', error);
            logout();
        }
        finally {
            setLoading(false);
        }
    };
}
