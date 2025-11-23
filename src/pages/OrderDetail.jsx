import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { 
    FiArrowLeft, FiPackage, FiTruck, FiCheckCircle,
    FiMapPin, FiCalendar, FiCreditCard
} from "react-icons/fi";
import { toast } from "react-toastify";
import { getOrderDetails } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import {
    formatCurrency,
    formatDateTime,
    getOrderStatusClass,
    getOrderStatusText,
    getPaymentStatusClass,
    getPaymentStatusText
} from "../utils/formatters";

export default function OrderDetail() {
    const { orderNumber } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    // Verificar se veio da criação do pedido
    const orderCreated = location.state?.orderCreated;

    // CARREGAR DETALHES DO PEDIDO
    useEffect(() => {
        loadOrderDetails();
    }, [orderNumber]);

    const loadOrderDetails = async () => {
        try {
            setLoading(true);
            const data = await getOrderDetails(orderNumber);
            setOrder(data);
            
            // Mostrar toast de sucesso se foi criado agora
            if (orderCreated) {
                toast.success('🎉 Pedido criado com sucesso!');
            }
        } catch (error) {
            const message = getErrorMessage(error);
            toast.error(message);
            navigate('/orders');
        } finally {
            setLoading(false);
        }
    };

    // TIMELINE DO PEDIDO
    const getOrderTimeline = () => {
        const statuses = [
            { key: 'pending', label: 'Pedido Criado', icon: FiPackage },
            { key: 'confirmed', label: 'Confirmado', icon: FiCheckCircle },
            { key: 'processing', label: 'Em Processamento', icon: FiPackage },
            { key: 'shipped', label: 'Enviado', icon: FiTruck },
            { key: 'delivered', label: 'Entregue', icon: FiCheckCircle }
        ];

        const currentIndex = statuses.findIndex(s => s.key === order.status);
    
        return statuses.map((status, index) => ({
            ...status,
            completed: index <= currentIndex,
            active: index === currentIndex
        }));
    };

    // LOADING STATE
    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!order) return null;

    const timeline = getOrderTimeline();

    return (
        <div className="min-h-screen bg-gray-50 page-transition">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            
                {/* Header */}
                <div className="mb-8">
                    <button
                        onClick={() => navigate('/orders')}
                        className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
                    >
                        <FiArrowLeft className="w-5 h-5 mr-2" />
                        Voltar para Meus Pedidos
                    </button>
                
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                Pedido #{order.order_number}
                            </h1>
                            <p className="text-gray-600">
                                Realizado em {formatDateTime(order.created_at)}
                            </p>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                            <span className={`${getOrderStatusClass(order.status)} text-center`}>
                                {getOrderStatusText(order.status)}
                            </span>
                            <span className={`${getPaymentStatusClass(order.payment_status)} text-center`}>
                                {getPaymentStatusText(order.payment_status)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Timeline de Status */}
                {order.status !== 'cancelled' && (
                    <div className="card mb-6">
                        <h2 className="font-semibold text-gray-900 mb-6">Status do Pedido</h2>
                        <div className="relative">
                            {/* Linha de progresso */}
                            <div className="absolute top-5 left-0 w-full h-0.5 bg-gray-200">
                                <div
                                    className="h-full bg-primary-600 transition-all duration-500"
                                    style={{
                                        width: `${(timeline.findIndex(t => t.active) / (timeline.length - 1)) * 100}%`
                                    }}
                                ></div>
                            </div>

                            {/* Steps */}
                            <div className="relative flex justify-between">
                                {timeline.map((step, index) => {
                                    const Icon = step.icon;
                                    return (
                                        <div key={step.key} className="flex flex-col items-center" style={{ width: '100px' }}>
                                            <div
                                                className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-colors ${
                                                step.completed
                                                    ? 'bg-primary-600 text-white'
                                                    : 'bg-gray-200 text-gray-400'
                                                }`}
                                            >
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <span
                                                className={`text-xs text-center ${
                                                step.completed ? 'text-gray-900 font-medium' : 'text-gray-500'
                                                }`}
                                            >
                                                {step.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                    {/* Detalhes Principais */}
                    <div className="lg:col-span-2 space-y-6">
                        
                        {/* Itens do Pedido */}
                        <div className="card">
                            <h2 className="font-semibold text-gray-900 mb-4">Itens do Pedido</h2>
                            <div className="space-y-4">
                                {order.items?.map((item) => (
                                    <div key={item.id} className="flex gap-4 pb-4 border-b border-gray-200 last:border-0 last:pb-0">
                                        <img
                                            src={item.product?.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'}
                                            alt={item.product?.name}
                                            className="w-20 h-20 object-cover rounded border border-gray-200"
                                            onError={(e) => {
                                                e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200';
                                            }}
                                        />
                                        <div className="flex-1">
                                            <h3 className="font-medium text-gray-900 mb-1">
                                                {item.product?.name}
                                            </h3>
                                            <p className="text-sm text-gray-500 mb-2">
                                                Quantidade: {item.quantity}
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                {formatCurrency(item.price)} x {item.quantity}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-gray-900">
                                                {formatCurrency(item.sub_total)}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Informações de Entrega */}
                        <div className="card">
                            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <FiMapPin className="w-5 h-5" />
                                Endereço de Entrega
                            </h2>
                            <p className="text-gray-700 whitespace-pre-line">
                                {order.shipping_address}
                            </p>
                        </div>
                    </div>

                    {/* Resumo do Pedido */}
                    <div className="lg:col-span-1 space-y-6">
                        
                        {/* Resumo Financeiro */}
                        <div className="card">
                            <h2 className="font-semibold text-gray-900 mb-4">Resumo</h2>
                            <div className="space-y-3">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>{formatCurrency(order.total_amount)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Frete</span>
                                    <span className="text-green-600">Grátis</span>
                                </div>
                                <div className="border-t border-gray-200 pt-3">
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-gray-900">Total</span>
                                        <span className="text-xl font-bold text-primary-600">
                                            {formatCurrency(order.total_amount)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Informações de Pagamento */}
                        <div className="card">
                            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <FiCreditCard className="w-5 h-5" />
                                Pagamento
                            </h2>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Método:</span>
                                    <span className="font-medium text-gray-900">
                                        {order.payment_method === 'reference' && 'Referência Bancária'}
                                        {order.payment_method === 'mobile' && 'Pagamento Móvel'}
                                        {order.payment_method === 'card' && 'Cartão de Crédito'}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Status:</span>
                                    <span className={getPaymentStatusClass(order.payment_status)}>
                                        {getPaymentStatusText(order.payment_status)}
                                    </span>
                                </div>
                                {order.transaction_id && (
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">ID da Transação:</span>
                                        <span className="font-mono text-xs text-gray-900">
                                        {order.transaction_id.substring(0, 12)}...
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Data de Criação */}
                        <div className="card">
                            <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <FiCalendar className="w-5 h-5" />
                                Data do Pedido
                            </h2>
                            <p className="text-gray-700">
                                {formatDateTime(order.created_at)}
                            </p>
                        </div>

                        {/* Ajuda */}
                        <div className="card bg-blue-50 border-blue-200">
                            <h3 className="font-semibold text-blue-900 mb-2">
                                Precisa de ajuda?
                            </h3>
                            <p className="text-sm text-blue-800 mb-3">
                                Entre em contato com nosso suporte para dúvidas sobre seu pedido.
                            </p>
                            <a href="mailto:suporte@marketangola.ao" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                                suporte@marketangola.ao
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
