import { useState, useEffect } from "react";
import { FiPackage, FiCheck, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import { getSellerOrders, updateOrderStatus } from "../../services/orderService";
import { getErrorMessage } from "../../services/api";
import { 
    formatCurrency,
    formatDateTime,
    getOrderStatusClass,
    getOrderStatusText
 } from "../../utils/formatters";

export default function SellerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  // CARREGAR PEDIDOS
  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await getSellerOrders();
      setOrders(data);
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // ATUALIZAR STATUS DO PEDIDO
  const handleStatusUpdate = async (orderNumber, newStatus) => {
    try {
      setUpdatingOrderId(orderNumber);
      await updateOrderStatus(orderNumber, newStatus);
      
      // Atualizar localmente
      setOrders(orders.map(order =>
        order.order_number === orderNumber
          ? { ...order, status: newStatus }
          : order
      ));
      
      toast.success('Status atualizado com sucesso!');
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // FILTRAR PEDIDOS
  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true;
    return order.status === filter;
  });

  // LOADING STATE
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 page-transition">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-48"></div>
            {[1, 2, 3].map(i => (
              <div key={i} className="h-40 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Pedidos Recebidos
          </h1>
          <p className="text-gray-600">
            Gerencie os pedidos da sua loja
          </p>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Todos ({orders.length})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'pending'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pendentes ({orders.filter(o => o.status === 'pending').length})
            </button>
            <button
              onClick={() => setFilter('confirmed')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'confirmed'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Confirmados ({orders.filter(o => o.status === 'confirmed').length})
            </button>
            <button
              onClick={() => setFilter('processing')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'processing'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Em Processamento ({orders.filter(o => o.status === 'processing').length})
            </button>
          </div>
        </div>

        {/* Lista de Pedidos */}
        {filteredOrders.length > 0 ? (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div key={order.order_number} className="card">
                
                {/* Header do Pedido */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-gray-200">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Pedido #{order.order_number}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {formatDateTime(order.created_at)}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className={getOrderStatusClass(order.status)}>
                      {getOrderStatusText(order.status)}
                    </span>
                    <span className="text-xl font-bold text-primary-600">
                      {formatCurrency(order.total_amount)}
                    </span>
                  </div>
                </div>

                {/* Itens do Pedido */}
                <div className="py-4 border-b border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-3">Itens:</h4>
                  <div className="space-y-2">
                    {order.items?.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 text-sm">
                        <img
                          src={item.product?.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                          alt={item.product?.name}
                          className="w-12 h-12 object-cover rounded"
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100';
                          }}
                        />
                        <div className="flex-1">
                          <p className="text-gray-900 font-medium">{item.product?.name}</p>
                          <p className="text-gray-600">Qtd: {item.quantity}</p>
                        </div>
                        <p className="font-medium text-gray-900">
                          {formatCurrency(item.sub_total)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Endereço de Entrega */}
                <div className="py-4 border-b border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-2">Endereço de Entrega:</h4>
                  <p className="text-sm text-gray-600">{order.shipping_address}</p>
                </div>

                {/* Ações - Atualizar Status */}
                <div className="pt-4">
                  <h4 className="font-medium text-gray-900 mb-3">Atualizar Status:</h4>
                  <div className="flex flex-wrap gap-2">
                    {order.status === 'pending' && (
                      <button
                        onClick={() => handleStatusUpdate(order.order_number, 'confirmed')}
                        disabled={updatingOrderId === order.order_number}
                        className="btn-primary flex items-center gap-2 disabled:opacity-50"
                      >
                        <FiCheck className="w-4 h-4" />
                        Confirmar Pedido
                      </button>
                    )}
                    
                    {order.status === 'confirmed' && (
                      <button
                        onClick={() => handleStatusUpdate(order.order_number, 'processing')}
                        disabled={updatingOrderId === order.order_number}
                        className="btn-primary flex items-center gap-2 disabled:opacity-50"
                      >
                        <FiPackage className="w-4 h-4" />
                        Iniciar Processamento
                      </button>
                    )}
                    
                    {order.status === 'processing' && (
                      <button
                        onClick={() => handleStatusUpdate(order.order_number, 'shipped')}
                        disabled={updatingOrderId === order.order_number}
                        className="btn-primary flex items-center gap-2 disabled:opacity-50"
                      >
                        <FiPackage className="w-4 h-4" />
                        Marcar como Enviado
                      </button>
                    )}

                    {order.status === 'shipped' && (
                      <button
                        onClick={() => handleStatusUpdate(order.order_number, 'delivered')}
                        disabled={updatingOrderId === order.order_number}
                        className="btn-primary flex items-center gap-2 disabled:opacity-50"
                      >
                        <FiCheck className="w-4 h-4" />
                        Marcar como Entregue
                      </button>
                    )}

                    {['pending', 'confirmed', 'processing'].includes(order.status) && (
                      <button
                        onClick={() => handleStatusUpdate(order.order_number, 'cancelled')}
                        disabled={updatingOrderId === order.order_number}
                        className="btn-secondary text-red-600 hover:bg-red-50 flex items-center gap-2 disabled:opacity-50"
                      >
                        <FiX className="w-4 h-4" />
                        Cancelar Pedido
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Estado Vazio
          <div className="card text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiPackage className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhum pedido {filter !== 'all' ? getOrderStatusText(filter).toLowerCase() : 'encontrado'}
            </h3>
            <p className="text-gray-600 mb-6">
              {filter === 'all'
                ? 'Você ainda não recebeu nenhum pedido'
                : `Você não tem pedidos ${getOrderStatusText(filter).toLowerCase()}`}
            </p>
            {filter !== 'all' && (
              <button
                onClick={() => setFilter('all')}
                className="btn-secondary"
              >
                Ver Todos os Pedidos
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
