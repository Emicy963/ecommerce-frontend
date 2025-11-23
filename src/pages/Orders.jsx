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
}
