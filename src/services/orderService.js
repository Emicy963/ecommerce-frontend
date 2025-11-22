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
