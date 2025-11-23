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
    getOrderStatusTextText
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
 }
