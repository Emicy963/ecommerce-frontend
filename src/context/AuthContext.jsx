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

    // FUNÇÃO DE LOGIN
    /**
   * Fazer login do usuário
   * @param {string} username - Nome de usuário
   * @param {string} password - Senha
   * @returns {Promise<boolean>} - Sucesso do login
   */
    const login = async (username, password) => {
        try {
            setLoading(true);

            // Fazer requisição de login
            const response = await api.post('/auth/token/', {
                username,
                password,
            });
            
            const { access, refresh, user: userData } = response.data;

            // Salvar tokens e dados do usuário
            localStorage.setItem('access_token', access);
            localStorage.setItem('refresh_token', refresh);
            localStorage.setItem('user', JSON.stringify(userData));

            // Atualizar estado
            setUser(userData);
            setIsAuthenticated(true);

            toast.success(`Bem-vindo, ${userData.first_name || userData.username}!`);
            return true;
        } catch (error) {
            const message = getErrorMessage(error);
            toast.error(message);
            return false;
        }
        finally {
            setLoading(false);
        }
    };

    // FUNÇÃO DE REGISTRO
    /**
   * Registrar novo usuário
   * @param {Object} userData - Dados do usuário
   * @returns {Promise<boolean>} - Sucesso do registro
   */
    const register = async (userData) => {
        try {
            setLoading(true)

            // Fazer requisição de registro
            await api.post('/auth/register/', userData);
            
            toast.success('Conta criada com sucesso! Faça login para continuar.');
            return true;
        } catch (error) {
            const message = getErrorMessage(error);
            toast.error(message);
            return false;
        }
        finally {
            setLoading(false);
        }
    };

    // FUNÇÃO DE LOGOUT
    /**
     * Fazer logout do usuário
     */
    const logout = async () => {
        try {
            // Tentar fazer logout na API
            await api.post('/auth/logout/');
        } catch (error) {
            console.error('Erro ao fazer logout na API:', error);
        }
        finally {
            // Limpar dados locais
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('user');
            
            // Limpar estado
            setUser(null);
            setIsAuthenticated(false);
            
            toast.info('Você saiu da sua conta');
        }
    };

    // FUNÇÃO PARA ATUALIZAR PERFIL
    /**
     * Atualizar dados do perfil do usuário
     */
    const updateProfile = async () => {
        try {
            const response = await api.get('/auth/profile/');
            setUser(response.data);
            localStorage.setItem('user', JSON.stringify(response.data));
        } catch (error) {
            console.error('Erro ao atualizar perfil:', error);
            return false;
        }
    };

    // VERIFICAÇÕES DE TIPO DE USUÁRIO
    const isBuyer = user?.user_type === 'buyer';
    const isSeller = user?.user_type === 'seller';
    const isAdmin = user?.user_type === 'admin';

    // Verificar se vendedor está aprovado
    const isSellerApproved = isSeller && user?.is_approved === true;


    // VALOR DO CONTEXTO
    const value = {
        user,
        loading,
        isAuthenticated,
        isBuyer,
        isSeller,
        isAdmin,
        isSellerApproved,
        login,
        register,
        logout,
        updateProfile,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
