import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { FiCreditCard, FiSmartphone, FiFileText } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatters';
import api, { getErrorMessage } from '../services/api';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal, cartCode, clearCart } = useCart();
  const { user } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('reference');

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      shipping_address: '',
      payment_method: 'reference'
    }
  });

  // Verificar se há itens no carrinho
  const cartItems = cart?.cartitems || [];
  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  /**
   * Handler de finalização de compra
   */
  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const orderData = {
        cart_code: cartCode || undefined,
        shipping_address: data.shipping_address,
        payment_method: paymentMethod
      };

      // Criar pedido
      const response = await api.post('/orders/create/', orderData);
      
      const { order, message } = response.data;
      
      // Limpar carrinho
      clearCart();
      
      // Mostrar mensagem de sucesso
      toast.success(message || 'Pedido criado com sucesso!');
      
      // Redirecionar para página de confirmação
      navigate(`/orders/${order.order_number}`, {
        state: { orderCreated: true }
      });
      
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Finalizar Compra
          </h1>
          <p className="text-gray-600">
            Revise seu pedido e complete a compra
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Formulário de Checkout */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Informações do Cliente */}
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Informações de Contato
                </h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome
                      </label>
                      <input
                        type="text"
                        value={`${user?.first_name} ${user?.last_name}`}
                        disabled
                        className="input-field bg-gray-50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={user?.email}
                        disabled
                        className="input-field bg-gray-50"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Endereço de Entrega */}
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Endereço de Entrega
                </h2>
                <div>
                  <label htmlFor="shipping_address" className="block text-sm font-medium text-gray-700 mb-2">
                    Endereço Completo *
                  </label>
                  <textarea
                    id="shipping_address"
                    rows={3}
                    className={`input-field ${errors.shipping_address ? 'border-red-500' : ''}`}
                    placeholder="Rua, número, bairro, cidade..."
                    {...register('shipping_address', {
                      required: 'Endereço é obrigatório',
                      minLength: {
                        value: 10,
                        message: 'Endereço muito curto'
                      }
                    })}
                  />
                  {errors.shipping_address && (
                    <p className="mt-1 text-sm text-red-600">{errors.shipping_address.message}</p>
                  )}
                </div>
              </div>

              {/* Método de Pagamento */}
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Método de Pagamento
                </h2>
                
                <div className="space-y-3">
                  {/* Referência Bancária */}
                  <label className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'reference' ? 'border-primary-600 bg-primary-50' : 'border-gray-300 hover:border-gray-400'
                  }`}>
                    <input
                      type="radio"
                      value="reference"
                      checked={paymentMethod === 'reference'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1"
                    />
                    <div className="ml-3 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <FiFileText className="w-5 h-5 text-primary-600" />
                        <span className="font-medium text-gray-900">Referência Bancária</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Receba uma referência para pagar em qualquer banco ou caixa multibanco
                      </p>
                    </div>
                  </label>

                  {/* Pagamento Móvel */}
                  <label className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'mobile' ? 'border-primary-600 bg-primary-50' : 'border-gray-300 hover:border-gray-400'
                  }`}>
                    <input
                      type="radio"
                      value="mobile"
                      checked={paymentMethod === 'mobile'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1"
                    />
                    <div className="ml-3 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <FiSmartphone className="w-5 h-5 text-green-600" />
                        <span className="font-medium text-gray-900">Pagamento Móvel</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Pague usando sua carteira móvel (Multicaixa Express, Unitel Money, etc.)
                      </p>
                    </div>
                  </label>

                  {/* Cartão de Crédito/Débito */}
                  <label className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'card' ? 'border-primary-600 bg-primary-50' : 'border-gray-300 hover:border-gray-400'
                  }`}>
                    <input
                      type="radio"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1"
                    />
                    <div className="ml-3 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <FiCreditCard className="w-5 h-5 text-blue-600" />
                        <span className="font-medium text-gray-900">Cartão de Crédito/Débito</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Pague de forma segura com seu cartão Visa, Mastercard ou outros
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Resumo do Pedido */}
            <div className="lg:col-span-1">
              <div className="card sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Resumo do Pedido
                </h2>

                {/* Itens */}
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <img
                        src={item.product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100'}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100';
                        }}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 line-clamp-2">
                          {item.product.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          Qtd: {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {formatCurrency(item.sub_total)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totais */}
                <div className="space-y-2 pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatCurrency(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Frete</span>
                    <span>Grátis</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 mt-2">
                    <div className="flex justify-between">
                      <span className="text-lg font-bold text-gray-900">Total</span>
                      <span className="text-2xl font-bold text-primary-600">
                        {formatCurrency(cartTotal)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Botão de Finalizar */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full mt-6"
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="spinner w-5 h-5 border-2"></div>
                      Processando...
                    </div>
                  ) : (
                    'Finalizar Pedido'
                  )}
                </button>

                {/* Nota de Segurança */}
                <p className="text-xs text-gray-500 text-center mt-4">
                  Ao finalizar, você concorda com nossos termos de uso e política de privacidade
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
