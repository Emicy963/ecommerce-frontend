import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import api, { getErrorMessage } from "../services/api";
import { useAuth } from "./AuthContext";

// Criar o contexto do carrinho
const CartContext = createContext(null);

// Hook customizado para usar o contexto
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart deve ser usado dentro de CartProvider');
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
    for (let i = 0; i < 11; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
};

// PROVIDER DO CONTEXTO DO CARRINHO
export const CartProvider = ({ children }) => {
    const { isAuthenticated, user } = useAuth();

    const [cart, setCart] = useState(null);
    const [cartCode, setCartCode] = useState(null);
    const [loading, setLoading] = useState(false);
    const [cartCount, setCartCount] = useState(0);
    const [cartTotal, setCartTotal] = useState(0);

    // INICIALIZAR CARRINHO AO MONTAR
    useEffect(() => {
        initializeCart();
    }, [isAuthenticated]);

    /**
     * Inicializar carrinho (anônimo ou do usuário)
     */
    const initializeCart = async () => {
        try {
            if (isAuthenticated) {
                // Usuário autenticado: buscar carrinho do servidor
                await fetchUserCart();
            } else {
                // Usuário anônimo: verificar se já tem carrinho no localStorage
                const savedCartCode = localStorage.getItem('cart_code');
                if (savedCartCode) {
                    setCartCode(savedCartCode);
                    await fetchCart(savedCartCode);
                }
            }
        } catch (error) {
            console.error('Erro ao inicializar carrinho:', error);
        }
    };

    // BUSCAR CARRINHO DO USUÁRIO AUTENTICADO
    const fetchUserCart = async () => {
        try {
            const response = await api.get('/cart/user/');
            setCart(response.data);
            setCartCode(response.data.cart_code);
            updateCartStats(response.data);
        } catch (error) {
            // Se não tiver carrinho (404), inicialize um vazio
            if (error.response?.status === 404) {
                setCart({ cartitems: [], cart_total: '0.00' });
                setCartCode(null); // Garantir que o cartCode seja nulo
            } else {
                console.error('Erro ao buscar carrinho do usuário:', error);
            }
        }
    };

    // BUSCAR CARRINHO ANÔNIMO PELO CÓDIGO
    const fetchCart = async (code) => {
        try {
            const response = await api.get(`/cart/${code}/`);
            setCart(response.data);
            updateCartStats(response.data);
        } catch (error) {
            console.error('Erro ao buscar carrinho:', error);
        }
    };

    // CRIAR NOVO CARRINHO ANÔNIMO
    const createCart = async () => {
        try {
            const response = await api.post('/cart/create/');
            const newCartCode = response.data.cart_code;

            setCartCode(newCartCode);
            setCart(response.data);

            // Salvar no localStorage
            localStorage.setItem('cart_code', newCartCode);

            return newCartCode;
        } catch (error) {
            toast.error('Erro ao criar carrinho');
            throw error;
        }
    };

    // ADICIONAR PRODUTO AO CARRINHO
    const addToCart = async (productId, quantity = 1) => {
        try {
            setLoading(true);

            // Se usuário não autenticado e não tem carrinho, criar
            let currentCartCode = cartCode;
            if (!isAuthenticated && !currentCartCode) {
                const newCart = await api.post('/cart/create/');
                currentCartCode = newCart.data.cart_code;
                setCartCode(currentCartCode);
                localStorage.setItem('cart_code', currentCartCode);
            }

            // Preparar dados
            const data = {
                product_id: productId,
                quantity: quantity
            };

            // Adicionar cart_code se não autenticado
            if (!isAuthenticated) {
                data.cart_code = currentCartCode;
            }

            // Fazer requisição
            const response = await api.post('/cart/add/', data);

            setCart(response.data);
            updateCartStats(response.data);

            toast.success('Produto adicionado ao carrinho!');
            return true;
        } catch (error) {
            const message = getErrorMessage(error);
            toast.error(message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // ATUALIZAR QUANTIDADE DE ITEM
    const updateQuantity = async (itemId, quantity) => {
        try {
            setLoading(true);

            const data = {
                item_id: itemId,
                quantity: quantity
            };

            const response = await api.put('/cart/update/', data);

            setCart(response.data);
            updateCartStats(response.data);

            toast.success('Quantidade atualizada!');
            return true;
        } catch (error) {
            const message = getErrorMessage(error);
            toast.error(message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // REMOVER ITEM DO CARRINHO
    const removeItem = async (itemId) => {
        try {
            setLoading(true);

            await api.delete(`/cart/item/${itemId}/`);

            // Atualizar carrinho localmente
            const updatedCart = {
                ...cart,
                cartitems: cart.cartitems.filter(item => item.id !== itemId)
            };

            // Recalcular total
            const newTotal = updatedCart.cartitems.reduce(
                (sum, item) => sum + parseFloat(item.sub_total), 
                0
            );
            updatedCart.cart_total = newTotal.toFixed(2);

            setCart(updatedCart);
            updateCartStats(updatedCart);

            toast.success('Item removido do carrinho');
            return true;
        } catch (error) {
            const message = getErrorMessage(error);
            toast.error(message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // LIMPAR CARRINHO
    const clearCart = () => {
        setCart({ cartitems: [], cart_total: '0.00' });
        setCartCount(0);
        setCartTotal(0);

        if (!isAuthenticated) {
            localStorage.removeItem('cart_code');
            setCartCode(null);
        }
    };

    // MESCLAR CARRINHO ANÔNIMO COM USUÁRIO
    // (Chamado após login)
    const mergeCart = async () => {
        try {
            const tempCartCode = localStorage.getItem('cart_code');

            if (tempCartCode) {
                await api.post('/cart/merge/', {
                    temp_cart_code: tempCartCode
                });
                // Limpar carrinho anônimo
                localStorage.removeItem('cart_code');
                setCartCode(null);

                // Buscar carrinho mesclado
                await fetchUserCart();
                
                toast.success('Carrinho sincronizado!');
            }
        } catch (error) {
            console.error('Erro ao mesclar carrinho:', error);
        }
    };

    // ATUALIZAR ESTATÍSTICAS DO CARRINHO
    const updateCartStats = (cartData) => {
        if (cartData && cartData.cartitems) {
            // Calcular quantidade total de itens
            const count = cartData.cartitems.reduce(
                (sum, item) => sum + item.quantity, 
                0
            );
            setCartCount(count);
            
            // Total do carrinho
            setCartTotal(parseFloat(cartData.cart_total || 0));
        } else {
            setCartCount(0);
            setCartTotal(0);
        }
    };

    // ATUALIZAR CARRINHO APÓS LOGIN
    useEffect(() => {
        if (isAuthenticated) {
            // Verificar se há carrinho anônimo para mesclar
            const tempCartCode = localStorage.getItem('cart_code');
            if (tempCartCode) {
                mergeCart();
            } else {
                fetchUserCart();
            }
        }
    }, [isAuthenticated]);

    // VALOR DO CONTEXTO
    const value = {
        cart,
        cartCode,
        cartCount,
        cartTotal,
        loading,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        refreshCart: isAuthenticated ? fetchUserCart : () => fetchCart(cartCode),
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};
