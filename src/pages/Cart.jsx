import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatters';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, cartTotal, updateQuantity, removeItem, loading } = useCart();
  const { isAuthenticated } = useAuth();

  // Verificar se carrinho existe e tem itens
  const cartItems = cart?.cartitems || [];
  const isEmpty = cartItems.length === 0;

  // ==========================================
  // HANDLERS
  // ==========================================
  
  const handleQuantityChange = async (itemId, currentQuantity, delta) => {
    const newQuantity = currentQuantity + delta;
    if (newQuantity >= 1) {
      await updateQuantity(itemId, newQuantity);
    }
  };

  const handleRemoveItem = async (itemId) => {
    if (window.confirm('Deseja remover este item do carrinho?')) {
      await removeItem(itemId);
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
    } else {
      navigate('/checkout');
    }
  };

  // ==========================================
  // CARRINHO VAZIO
  // ==========================================
  if (isEmpty) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center page-transition">
        <div className="text-center max-w-md px-4">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Seu carrinho está vazio
          </h2>
          <p className="text-gray-600 mb-8">
            Adicione produtos ao carrinho para continuar suas compras
          </p>
          <Link to="/products" className="btn-primary inline-block">
            Continuar Comprando
          </Link>
        </div>
      </div>
    );
  }

  // ==========================================
  // CARRINHO COM ITENS
  // ==========================================
  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Carrinho de Compras
          </h1>
          <p className="text-gray-600">
            {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} no carrinho
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Lista de Itens */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="card">
                <div className="flex flex-col sm:flex-row gap-4">
                  
                  {/* Imagem do Produto */}
                  <Link
                    to={`/products/${item.product.slug}`}
                    className="w-full sm:w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0"
                  >
                    <img
                      src={item.product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200'}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200';
                      }}
                    />
                  </Link>

                  {/* Informações do Item */}
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <Link
                          to={`/products/${item.product.slug}`}
                          className="font-semibold text-gray-900 hover:text-primary-600"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-gray-500 mt-1">
                          {item.product.store_name}
                        </p>
                      </div>
                      
                      {/* Botão Remover - Desktop */}
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        disabled={loading}
                        className="hidden sm:block text-red-600 hover:text-red-700 p-2"
                        title="Remover item"
                      >
                        <FiTrash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Preço e Quantidade */}
                    <div className="flex items-center justify-between mt-4">
                      {/* Seletor de Quantidade */}
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                          disabled={loading || item.quantity <= 1}
                          className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <FiMinus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-1 font-medium">{item.quantity}</span>
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                          disabled={loading}
                          className="p-2 hover:bg-gray-100 disabled:opacity-50"
                        >
                          <FiPlus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Preço */}
                      <div className="text-right">
                        <p className="text-sm text-gray-500">
                          {formatCurrency(item.product.price)} cada
                        </p>
                        <p className="text-lg font-bold text-gray-900">
                          {formatCurrency(item.sub_total)}
                        </p>
                      </div>
                    </div>

                    {/* Botão Remover - Mobile */}
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      disabled={loading}
                      className="sm:hidden mt-3 text-red-600 hover:text-red-700 text-sm flex items-center gap-1"
                    >
                      <FiTrash2 className="w-4 h-4" />
                      Remover
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Resumo do Pedido */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Resumo do Pedido
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatCurrency(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Frete</span>
                  <span className="text-sm text-green-600">Calculado no checkout</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-bold text-primary-600">
                      {formatCurrency(cartTotal)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Botão Finalizar Compra */}
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="btn-primary w-full mb-3"
              >
                {isAuthenticated ? 'Finalizar Compra' : 'Fazer Login para Continuar'}
              </button>

              <Link
                to="/products"
                className="btn-secondary w-full text-center block"
              >
                Continuar Comprando
              </Link>

              {/* Informações Adicionais */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Pagamento seguro</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Entrega rápida</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Devolução em até 7 dias</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
