import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    FiPackage, FiDollarSign, FiShoppingBag, 
    FiTrendingUp, FiEye, FiEdit
} from "react-icons/fi";
import { toast } from "react-toastify";
import { getSellerOrders } from "../../services/orderService";
import { getSellerProducts } from "../../services/productService";
import { useAuth } from "../../context/AuthContext";
import { 
    formatCurrency,
    getOrderStatusClass,
    getOrderStatusText
 } from "../../utils/formatters";
 import { getErrorMessage } from "../../services/api";

 export default function SellerDashboard() {
    const { user } = useAuth();

    const [stats, setStats] = useState({
        totalOrders: 0,
        totalRevenue: 0,
        totalProducts: 0,
        pendingOrders: 0
    })
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // CARREGAR DADOS
    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            setLoading(true);

            // Buscar pedidos e produtos
            const [orders, products] = await Promise.all([
                getSellerOrders(),
                getSellerProducts()
            ]);

            // Calcular estatísticas
            const totalRevenue = orders.reduce((sum, order) => {
                return sum + parseFloat(order.total_amount || 0);
            }, 0);

            const pendingOrders = orders.filter(
                order => order.status === 'pending' || order.status === 'confirmed'
            ).length;

            setStats({
                totalOrders: orders.length,
                totalRevenue: totalRevenue,
                totalProducts: products.length,
                pendingOrders: pendingOrders
            })

            // Últimos 5 pedidos
            setRecentOrders(orders.slice(0, 5));

        } catch (error) {
            const message = getErrorMessage(error);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    // LOADING STATE
    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 page-transition">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="animate-pulse space-y-4">
                        <div className="h-8 bg-gray-200 rounded w-48"></div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
                            ))}
                        </div>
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
                        Dashboard do Vendedor
                    </h1>
                    <p className="text-gray-600">
                        Bem-vindo, {user?.first_name}! Aqui está um resumo da sua loja.
                    </p>
                </div>

                {/* Cards de Estatísticas */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

                    {/* Total de Pedidos */}
                    <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                <FiShoppingBag className="w-6 h-6" />
                            </div>
                        </div>
                        <p className="text-blue-100 text-sm mb-1">Total de Pedidos</p>
                        <p className="text-3xl font-bold">{stats.totalOrders}</p>
                    </div>

                    {/* Receita Total */}
                    <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                <FiDollarSign className="w-6 h-6" />
                            </div>
                        </div>
                        <p className="text-green-100 text-sm mb-1">Receita Total</p>
                        <p className="text-3xl font-bold">{formatCurrency(stats.totalRevenue)}</p>
                    </div>

                    {/* Total de Produtos */}
                    <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                <FiPackage className="w-6 h-6" />
                            </div>
                        </div>
                        <p className="text-purple-100 text-sm mb-1">Total de Produtos</p>
                        <p className="text-3xl font-bold">{stats.totalProducts}</p>
                    </div>

                    {/* Pedidos Pendentes */}
                    <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                <FiTrendingUp className="w-6 h-6" />
                            </div>
                        </div>
                        <p className="text-orange-100 text-sm mb-1">Pedidos Pendentes</p>
                        <p className="text-3xl font-bold">{stats.pendingOrders}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Pedidos Recentes */}
                    <div className="lg:col-span-2">
                        <div className="card">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-gray-900">
                                    Pedidos Recentes
                                </h2>
                                <Link 
                                    to="/seller/orders" 
                                    className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                                >
                                    Ver Todos
                                </Link>
                            </div>

                            {recentOrders.length > 0 ? (
                                <div className="space-y-4">
                                {recentOrders.map((order) => (
                                    <div 
                                    key={order.order_number} 
                                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                    >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                        <h3 className="font-semibold text-gray-900">
                                            Pedido #{order.order_number}
                                        </h3>
                                        <span className={getOrderStatusClass(order.status)}>
                                            {getOrderStatusText(order.status)}
                                        </span>
                                        </div>
                                        <p className="text-sm text-gray-600">
                                        {order.items?.length || 0} item{order.items?.length !== 1 ? 's' : ''} • {formatCurrency(order.total_amount)}
                                        </p>
                                    </div>
                                    <Link
                                        to={`/seller/orders`}
                                        className="btn-secondary flex items-center gap-2"
                                    >
                                        <FiEye className="w-4 h-4" />
                                        Ver
                                    </Link>
                                    </div>
                                ))}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-gray-500">
                                <FiShoppingBag className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                                <p>Nenhum pedido ainda</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Ações Rápidas */}
                    <div className="lg:col-span-1 space-y-6">
                        
                        {/* Ações */}
                        <div className="card">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">
                                Ações Rápidas
                            </h2>
                            <div className="space-y-3">
                                <Link
                                    to="/seller/products/create"
                                    className="btn-primary w-full flex items-center justify-center gap-2"
                                >
                                    <FiPackage className="w-5 h-5" />
                                    Adicionar Produto
                                </Link>
                                <Link
                                    to="/seller/products"
                                    className="btn-secondary w-full flex items-center justify-center gap-2"
                                >
                                    <FiEdit className="w-5 h-5" />
                                    Gerenciar Produtos
                                </Link>
                                <Link
                                    to="/seller/orders"
                                    className="btn-secondary w-full flex items-center justify-center gap-2"
                                >
                                    <FiShoppingBag className="w-5 h-5" />
                                    Ver Pedidos
                                </Link>
                                <Link
                                    to="/seller/store"
                                    className="btn-secondary w-full flex items-center justify-center gap-2"
                                >
                                    <FiEdit className="w-5 h-5" />
                                    Editar Loja
                                </Link>
                            </div>
                        </div>

                        {/* Dicas */}
                        <div className="card bg-blue-50 border-blue-200">
                            <h3 className="font-semibold text-blue-900 mb-3">
                                💡 Dica do Dia
                            </h3>
                            <p className="text-sm text-blue-800 mb-3">
                                Adicione descrições detalhadas e imagens de qualidade aos seus produtos para aumentar as vendas!
                            </p>
                            <Link 
                                to="/seller/products/create" 
                                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                            >
                                Adicionar Produto →
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
 }
