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
    const getOrderTimeLine = () => {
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

    const timeLine = getOrderTimeLine;
}
