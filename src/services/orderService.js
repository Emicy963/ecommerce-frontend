import api from "./api";

/**
 * Serviços relacionados a pedidos
 */

// PEDIDOS DO CLIENTE

/**
 * Criar novo pedido
 * @param {Object} orderData - Dados do pedido
 * @returns {Promise} - Pedido criado
 */
export const createOrder = async (orderData) => {
    try {
        const response = await api.post('/orders/create/', orderData);
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Listar pedidos do usuário autenticado
 * @returns {Promise} - Lista de pedidos
 */
export const getMyOrders = async () => {
    try {
        const response = await api.get('/orders/');
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Buscar detalhes de um pedido específico
 * @param {string} orderNumber - Número de pedido
 * @returns {Promise} - Detalhes do pedido
 */
export const getOrderDetails = async (orderNumber) => {
    try {
        const response = await api.get(`/orders/${orderNumber}/`);
        return response.data;
    } catch (error) {
        throw error;
    }
};


/**
 * Cancelar pedido
 * @param {string} orderNumber - Número do pedido
 * @returns {Promise}
 */
export const cancelOrder = async (orderNumber) => {
    try {
        const response = await api.post(`/orders/${orderNumber}/cancel/`);
        return response.data;
    } catch (error) {
        throw error
    }
};

// PEDIDOS DO VENDEDOR

/**
 * Listar pedidos da loja do vendedor
 * @returns {Promise} - Lista de pedidos
 */
export const getSellerOrders = async () => {
    try {
        const response = await api.get('/orders/seller/orders/');
        return response.data;
    } catch (error) {
        throw error;
    }
};

/**
 * Atualizar status de um pedido (vendedor)
 * @param {string} orderNumber - Número de pedido
 * @param {string} status - Novo status
 * @returns {Promise}
 */
export const updateOrderStatus = async (orderNumber, status) => {
    try {
        const response = await api.put(`/orders/seller/${orderNumber}/status/`, {
            status
        });
        return response;
    } catch (error) {
        throw error;
    }
};

// ESTATÍSTICAS (VENDEDOR)

/**
 * Buscar estatísticas do vendedor
 * @returns {Promise} - Estatísticas
 */
export const getSellerStats = async () => {
    try {
        const response = await api.get('/orders/seller/stats/');
        return response.data;
    } catch (error) {
        throw error;
    }
};
