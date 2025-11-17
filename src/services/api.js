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
