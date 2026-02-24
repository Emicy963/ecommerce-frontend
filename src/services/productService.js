import api from './api';

/**
 * Serviços relacionados a produtos
 */

// ==========================================
// LISTAGEM E BUSCA DE PRODUTOS
// ==========================================

/**
 * Buscar todos os produtos com filtros opcionais
 * @param {Object} params - Parâmetros de filtro
 * @returns {Promise} - Lista de produtos
 */
export const getProducts = async (params = {}) => {
  try {
    const response = await api.get('/products/', { params });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Buscar produto por slug
 * @param {string} slug - Slug do produto
 * @returns {Promise} - Detalhes do produto
 */
export const getProductBySlug = async (slug) => {
  try {
    const response = await api.get(`/products/${slug}/`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Buscar produtos por termo de busca
 * @param {string} query - Termo de busca
 * @returns {Promise} - Lista de produtos
 */
export const searchProducts = async (query) => {
  try {
    const response = await api.get('/products/search/', {
      params: { query }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Listar todas as categorias
 * @returns {Promise} - Lista de categorias
 */
export const getCategories = async () => {
  try {
    const response = await api.get('/products/categories/');
    return response.data;
  } catch (error) {
    throw error;
  }
};

// ==========================================
// PRODUTOS DO VENDEDOR (AUTENTICADO)
// ==========================================

/**
 * Listar produtos do vendedor autenticado
 * @returns {Promise} - Lista de produtos
 */
export const getSellerProducts = async () => {
  try {
    const response = await api.get('/products/seller/');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Montar FormData a partir dos dados do produto.
 * O campo 'image' só é incluído se for um objeto File (arquivo novo selecionado).
 * Isso evita sobrescrever a imagem existente ao editar sem selecionar uma nova.
 *
 * @param {Object} productData - Dados do produto
 * @returns {FormData}
 */
const buildProductFormData = (productData) => {
  const formData = new FormData();

  Object.entries(productData).forEach(([key, value]) => {
    if (key === 'image') {
      // Só inclui a imagem se for um File de fato (novo upload)
      if (value instanceof File) {
        formData.append('image', value);
      }
      // Se for string (URL existente) ou null/undefined, ignora
    } else if (value !== null && value !== undefined) {
      formData.append(key, value);
    }
  });

  return formData;
};

/**
 * Criar novo produto (vendedor)
 * Envia como multipart/form-data para suportar upload de imagem.
 *
 * @param {Object} productData - Dados do produto (com image como File ou null)
 * @returns {Promise} - Produto criado
 */
export const createProduct = async (productData) => {
  try {
    const formData = buildProductFormData(productData);

    const response = await api.post('/products/seller/create/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Atualizar produto (vendedor)
 * Envia como multipart/form-data para suportar upload de imagem.
 * Se nenhuma imagem nova for selecionada, o campo não é enviado,
 * preservando a imagem já existente no servidor.
 *
 * @param {string} slug - Slug do produto
 * @param {Object} productData - Dados atualizados (com image como File ou null)
 * @returns {Promise} - Produto atualizado
 */
export const updateProduct = async (slug, productData) => {
  try {
    const formData = buildProductFormData(productData);

    const response = await api.put(`/products/seller/${slug}/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Deletar produto (vendedor)
 * @param {string} slug - Slug do produto
 * @returns {Promise}
 */
export const deleteProduct = async (slug) => {
  try {
    const response = await api.delete(`/products/seller/${slug}/`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// ==========================================
// REVIEWS
// ==========================================

/**
 * Buscar reviews de um produto
 * @param {number} productId - ID do produto
 * @returns {Promise} - Reviews e rating médio
 */
export const getProductReviews = async (productId) => {
  try {
    const response = await api.get(`/reviews/product/${productId}/`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Adicionar review para um produto
 * @param {Object} reviewData - Dados da review
 * @returns {Promise} - Review criada
 */
export const addReview = async (reviewData) => {
  try {
    const response = await api.post('/reviews/add/', reviewData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Buscar minhas reviews
 * @returns {Promise} - Lista de reviews do usuário
 */
export const getMyReviews = async () => {
  try {
    const response = await api.get('/reviews/user/');
    return response.data;
  } catch (error) {
    throw error;
  }
};

// ==========================================
// WISHLIST
// ==========================================

/**
 * Buscar wishlist do usuário
 * @returns {Promise} - Lista de produtos na wishlist
 */
export const getWishlist = async () => {
  try {
    const response = await api.get('/wishlist/');
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Adicionar/remover produto da wishlist (toggle)
 * @param {number} productId - ID do produto
 * @returns {Promise} - Resultado da operação
 */
export const toggleWishlist = async (productId) => {
  try {
    const response = await api.post('/wishlist/add/', { product_id: productId });
    // 201: adicionado, 204: removido
    return { added: response.status === 201 };
  } catch (error) {
    throw error;
  }
};
