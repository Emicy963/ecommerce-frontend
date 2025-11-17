import axios from 'axios';

// URL base da API - ajuste conforme necessário
const BASE_URL = 'http://localhost:8000/api/v1';

// Criar instância do Axios com configurações padrão
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 segundos
});

// INTERCEPTOR DE REQUEST
// Adiciona o token de autenticação automaticamente
api.interceptors.request.use(
    (config) => {
        // Pegar o token do localStorage
        const token = localStorage.getItem("access_token");

        // Se existir token, adicionar ao header
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// INTERCEPTOR DE RESPONSE
// Trata erros e renova token quando necessário
api.interceptors.response.use(
    (response) => {
        // Se a resposta for bem-sucedida, retornar normalmente
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // Se o erro for 401 (não autorizado) e não for uma retry
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                // Tentar renovar o token
                const refreshToken = localStorage.getItem("refresh_token");

                if (refreshToken) {
                    const response = await axios.post(`${BASE_URL}/auth/token/refresh/`, {
                        refresh: refreshToken
                    });

                    const { access } = response.data;

                    // Salvar novo token
                    localStorage.setItem("access_token", access);

                    // Atualizar o header da requisição original
                    originalRequest.headers.Authorization = `Bearer ${access}`;

                    // Tentar a requisição novamente
                    return api(originalRequest);
                }
            } catch (refreshError) {
                // Se falhar ao renovar, fazer logout
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                localStorage.removeItem('user');

                // Redirecionar para login
                window.location.href = "/login";

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
)

/**
 * Extrair mensagem de erro da resposta da API
 * @param {Error} error - Erro do Axios
 * @returns {string} - Mensagem de erro formatada
 */
export const getErrorMessage = (error) => {
  if (error.response) {
    // Erro da API
    const data = error.response.data;
    
    // Verificar diferentes formatos de erro
    if (typeof data === 'string') {
      return data;
    }
    
    if (data.error) {
      return data.error;
    }
    
    if (data.message) {
      return data.message;
    }
    
    if (data.detail) {
      return data.detail;
    }
    
    // Erros de validação (campo: [erros])
    if (typeof data === 'object') {
      const firstKey = Object.keys(data)[0];
      if (Array.isArray(data[firstKey])) {
        return data[firstKey][0];
      }
      return JSON.stringify(data);
    }
    
    return 'Erro ao processar requisição';
  } else if (error.request) {
    // Erro de rede
    return 'Erro de conexão. Verifique sua internet.';
  } else {
    // Outro erro
    return error.message || 'Erro desconhecido';
  }
};

/**
 * Fazer upload de arquivo (multipart/form-data)
 * @param {string} url - Endpoint da API
 * @param {FormData} formData - Dados do formulário
 * @returns {Promise} - Resposta da API
 */
export const uploadFile = async (url, formData) => {
  return api.post(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export default api;
