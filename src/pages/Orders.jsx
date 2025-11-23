import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiPackage, FiEye } from "react-icons/fi";
import { toast } from "react-toastify";
import { getMyOrders } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import {
    formatCurrency, 
    formatDateTime, 
    getOrderStatusClass, 
    getOrderStatusText,
    getPaymentStatusClass,
    getPaymentStatusText
} from "../utils/formatters";

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // all, pending, confirmed, delivered, cancelled

    // CARREGAR PEDIDOS
    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            setLoading(true);
            const data = await getMyOrders();
            setOrders(data);
        } catch (error) {
            const message = getErrorMessage(error);
            toast.error(message);
        } finally {
            setLoading(false);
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
                            <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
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
                        Meus Pedidos
                    </h1>
                    <p className="text-gray-600">
                        Acompanhe o status dos seus pedidos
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
                            onClick={() => setFilter('delivered')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                filter === 'delivered'
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            Entregues ({orders.filter(o => o.status === 'delivered').length})
                        </button>
                    </div>
                </div>

                {/* Lista de Pedidos */}
                {filteredOrders.length > 0 ? (
                    <div className="space-y-4">
                        {filteredOrders.map((order) => (
                            <div key={order.order_number} className="card hover:shadow-md transition-shadow">
                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                                    {/* Informações do Pedido */}
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-3">
                                            <h3 className="font-semibold text-gray-900 mb-1">
                                                Pedido #{order.order_number}
                                            </h3>
                                            <p className="text-sm text-gray-500">
                                                {formatDateTime(order.created_at)}
                                            </p>
                                        </div>
                                        <div className="flex flex-col items-end gap-2">
                                            <span className={getOrderStatusClass(order.status)}>
                                                {getOrderStatusText(order.status)}
                                            </span>
                                            <span className={getPaymentStatusClass(order.payment_status)}>
                                                {getPaymentStatusText(order.payment_status)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Itens do Pedido (preview) */}
                                    <div className="flex items-center gap-2 mb-3">
                                        <FiPackage className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm text-gray-600">
                                            {order.items?.length || 0} item{order.items?.length !== 1 ? 's' : ''}
                                        </span>
                                    </div>

                                    {/* Imagens dos produtos (preview) */}
                                    {order.items && order.items.length > 0 && (
                                        <div className="flex gap-2 mb-3">
                                            {order.items.slice(0, 3).map((item, idx) => (
                                                <img
                                                    key={idx}
                                                    src={item.product?.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                                                    alt={item.product?.name}
                                                    className="w-16 h-16 object-cover rounded border border-gray-200"
                                                    onError={(e) => {
                                                    e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100';
                                                    }}
                                                />
                                            ))}
                                            {order.items.length > 3 && (
                                                <div className="w-16 h-16 bg-gray-100 rounded border border-gray-200 flex items-center justify-center">
                                                    <span className="text-xs text-gray-600">
                                                        +{order.items.length - 3}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Endereço de Entrega (preview) */}
                                    <p className="text-sm text-gray-600 line-clamp-1">
                                        <span className="font-medium">Envio para:</span> {order.shipping_address}
                                    </p>
                                </div>

                                {/* Total e Ações */}
                                <div className="flex flex-col items-end gap-3 lg:min-w-[200px]">
                                    <div className="text-right">
                                        <p className="text-sm text-gray-500 mb-1">Total</p>
                                        <p className="text-2xl font-bold text-gray-900">
                                            {formatCurrency(order.total_amount)}
                                        </p>
                                    </div>

                                    <Link
                                        to={`/orders/${order.order_number}`}
                                        className="btn-primary flex items-center gap-2 w-full justify-center"
                                    >
                                        <FiEye className="w-4 h-4" />
                                        Ver Detalhes
                                    </Link>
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
                                ? 'Você ainda não fez nenhum pedido'
                                : `Você não tem pedidos ${getOrderStatusText(filter).toLowerCase()}`}
                        </p>
                        {filter !== 'all' ? (
                            <button
                                onClick={() => setFilter('all')}
                                className="btn-secondary"
                            >
                                Ver Todos os Pedidos
                            </button>
                        ) : (
                            <Link to="/products" className="btn-primary">
                                Começar a Comprar
                            </Link>
                        )}
                    </div>
                )}
             </div>
        </div>
    );
}
