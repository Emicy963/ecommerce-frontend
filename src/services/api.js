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
