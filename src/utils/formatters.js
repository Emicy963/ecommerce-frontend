/**
 * Utilitários para formatação de valores
 * Moeda, datas, números, etc.
 */

// ==========================================
// FORMATAÇÃO DE MOEDA (KWANZA)
// ==========================================

/**
 * Formatar valor em Kwanza Angolano
 * @param {string|number} value - Valor a ser formatado
 * @returns {string} - Valor formatado (ex: "450.000 Kz")
 */
export const formatCurrency = (value) => {
  if (!value && value !== 0) return '0 Kz';
  
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  // Formatar número com separador de milhares
  const formatted = numValue.toLocaleString('pt-AO', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
  
  return `${formatted} Kz`;
};

/**
 * Formatar valor compacto (ex: 1.5M, 450K)
 * @param {string|number} value - Valor a ser formatado
 * @returns {string} - Valor formatado compacto
 */
export const formatCurrencyCompact = (value) => {
  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  
  if (numValue >= 1000000) {
    return `${(numValue / 1000000).toFixed(1)}M Kz`;
  }
  if (numValue >= 1000) {
    return `${(numValue / 1000).toFixed(1)}K Kz`;
  }
  return `${numValue} Kz`;
};

// ==========================================
// FORMATAÇÃO DE DATAS
// ==========================================

/**
 * Formatar data no formato brasileiro
 * @param {string|Date} date - Data a ser formatada
 * @returns {string} - Data formatada (ex: "17/11/2024")
 */
export const formatDate = (date) => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return dateObj.toLocaleDateString('pt-AO', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

/**
 * Formatar data e hora
 * @param {string|Date} date - Data a ser formatada
 * @returns {string} - Data e hora formatada (ex: "17/11/2024 às 14:30")
 */
export const formatDateTime = (date) => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const dateStr = dateObj.toLocaleDateString('pt-AO', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  
  const timeStr = dateObj.toLocaleTimeString('pt-AO', {
    hour: '2-digit',
    minute: '2-digit'
  });
  
  return `${dateStr} às ${timeStr}`;
};

/**
 * Formatar data relativa (ex: "há 2 dias")
 * @param {string|Date} date - Data a ser formatada
 * @returns {string} - Data relativa
 */
export const formatRelativeDate = (date) => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now - dateObj;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  
  if (diffSec < 60) return 'agora mesmo';
  if (diffMin < 60) return `há ${diffMin} minuto${diffMin > 1 ? 's' : ''}`;
  if (diffHour < 24) return `há ${diffHour} hora${diffHour > 1 ? 's' : ''}`;
  if (diffDay < 7) return `há ${diffDay} dia${diffDay > 1 ? 's' : ''}`;
  
  return formatDate(date);
};

// ==========================================
// FORMATAÇÃO DE NÚMEROS
// ==========================================

/**
 * Formatar número com separadores de milhares
 * @param {number} value - Número a ser formatado
 * @returns {string} - Número formatado
 */
export const formatNumber = (value) => {
  if (!value && value !== 0) return '0';
  return value.toLocaleString('pt-AO');
};

/**
 * Formatar percentual
 * @param {number} value - Valor decimal (ex: 0.15 para 15%)
 * @returns {string} - Percentual formatado (ex: "15%")
 */
export const formatPercentage = (value) => {
  if (!value && value !== 0) return '0%';
  return `${(value * 100).toFixed(0)}%`;
};

// ==========================================
// FORMATAÇÃO DE TEXTO
// ==========================================

/**
 * Truncar texto com ellipsis
 * @param {string} text - Texto a ser truncado
 * @param {number} maxLength - Comprimento máximo
 * @returns {string} - Texto truncado
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

/**
 * Capitalizar primeira letra
 * @param {string} text - Texto
 * @returns {string} - Texto capitalizado
 */
export const capitalize = (text) => {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

/**
 * Formatar nome completo (primeira e última palavra capitalizadas)
 * @param {string} name - Nome completo
 * @returns {string} - Nome formatado
 */
export const formatName = (name) => {
  if (!name) return '';
  return name
    .split(' ')
    .map(word => capitalize(word))
    .join(' ');
};

// ==========================================
// STATUS E BADGES
// ==========================================

/**
 * Obter classe CSS para badge de status de pedido
 * @param {string} status - Status do pedido
 * @returns {string} - Classe CSS
 */
export const getOrderStatusClass = (status) => {
  const statusMap = {
    'pending': 'badge-warning',
    'confirmed': 'badge-info',
    'processing': 'badge-info',
    'shipped': 'badge-info',
    'delivered': 'badge-success',
    'cancelled': 'badge-error'
  };
  
  return statusMap[status] || 'badge';
};

/**
 * Obter texto amigável para status de pedido
 * @param {string} status - Status do pedido
 * @returns {string} - Texto amigável
 */
export const getOrderStatusText = (status) => {
  const statusMap = {
    'pending': 'Pendente',
    'confirmed': 'Confirmado',
    'processing': 'Em Processamento',
    'shipped': 'Enviado',
    'delivered': 'Entregue',
    'cancelled': 'Cancelado'
  };
  
  return statusMap[status] || status;
};

/**
 * Obter classe CSS para badge de status de pagamento
 * @param {string} status - Status de pagamento
 * @returns {string} - Classe CSS
 */
export const getPaymentStatusClass = (status) => {
  const statusMap = {
    'pending': 'badge-warning',
    'paid': 'badge-success',
    'failed': 'badge-error',
    'refunded': 'badge-info'
  };
  
  return statusMap[status] || 'badge';
};

/**
 * Obter texto amigável para status de pagamento
 * @param {string} status - Status de pagamento
 * @returns {string} - Texto amigável
 */
export const getPaymentStatusText = (status) => {
  const statusMap = {
    'pending': 'Pendente',
    'paid': 'Pago',
    'failed': 'Falhou',
    'refunded': 'Reembolsado'
  };
  
  return statusMap[status] || status;
};

// ==========================================
// VALIDAÇÕES
// ==========================================

/**
 * Validar email
 * @param {string} email - Email a ser validado
 * @returns {boolean} - True se válido
 */
export const isValidEmail = (email) => {
  const regex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  return regex.test(email);
};

/**
 * Validar telefone angolano
 * @param {string} phone - Telefone
 * @returns {boolean} - True se válido
 */
export const isValidPhone = (phone) => {
  // Formato: +244 9XX XXX XXX ou 9XX XXX XXX
  const regex = /^(\+244\s?)?9\d{8}$/;
  return regex.test(phone.replace(/\s/g, ''));
};

// ==========================================
// IMAGENS
// ==========================================

const BACKEND_URL = 'http://localhost:8000';
const IMAGE_PLACEHOLDER = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400';

/**
 * Resolver a URL completa de uma imagem de produto.
 *
 * O Django devolve caminhos relativos (ex: "/media/product_img/foto.jpg").
 * Esta função converte-os para URL absoluta. Se a imagem já for uma URL
 * completa ou estiver vazia, trata os casos adequadamente.
 *
 * @param {string|null} imagePath - Caminho da imagem vindo da API
 * @param {string} [placeholder] - Imagem de fallback (opcional)
 * @returns {string} - URL completa pronta para usar no <img src>
 */
export const getProductImageUrl = (imagePath, placeholder = IMAGE_PLACEHOLDER) => {
  if (!imagePath) return placeholder;

  // Já é URL completa (ex: imagem externa ou URL já resolvida)
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }

  // Caminho relativo do Django — adiciona o endereço do backend
  return `${BACKEND_URL}${imagePath}`;
};
