import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiMinus, FiPlus, FiArrowLeft, FiStar } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getProductBySlug, getProductReviews } from '../services/productService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatters';
import { getErrorMessage } from '../services/api';

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart, loading: cartLoading } = useCart();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // ==========================================
  // CARREGAR DADOS DO PRODUTO
  // ==========================================
  useEffect(() => {
    loadProduct();
    loadReviews();
  }, [slug]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const data = await getProductBySlug(slug);
      setProduct(data);
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const loadReviews = async () => {
    try {
      // Obter ID do produto primeiro (simplificado aqui)
      // Na prática, você pegaria do produto carregado
      // const data = await getProductReviews(productId);
      // setReviews(data.reviews);
      // setRating(data.rating);
    } catch (error) {
      console.error('Erro ao carregar reviews:', error);
    }
  };

  // ==========================================
  // HANDLERS
  // ==========================================
  
  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= (product?.stock_quantity || 99)) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    const success = await addToCart(product.id, quantity);
    if (success) {
      setQuantity(1); // Resetar quantidade
    }
  };

  const handleBuyNow = async () => {
    const success = await addToCart(product.id, quantity);
    if (success) {
      navigate('/cart');
    }
  };

  // ==========================================
  // LOADING STATE
  // ==========================================
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-32 mb-6"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-96 bg-gray-200 rounded-xl"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-12 bg-gray-200 rounded w-1/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const imageUrl = product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800';

  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Breadcrumb */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900"
          >
            <FiArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </button>
        </div>

        {/* Conteúdo Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Imagem do Produto */}
          <div className="card p-0 overflow-hidden">
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-96 object-cover"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800';
              }}
            />
          </div>

          {/* Informações do Produto */}
          <div className="space-y-6">
            {/* Nome da Loja */}
            <div>
              <Link to={`/store/${product.store}`} className="text-sm text-primary-600 hover:text-primary-700">
                {product.store_name || 'Loja'}
              </Link>
            </div>

            {/* Nome do Produto */}
            <h1 className="text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            {/* Rating (se disponível) */}
            {rating && (
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FiStar
                      key={star}
                      className={`w-5 h-5 ${
                        star <= rating.average_rating
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  ({rating.total_reviews} avaliações)
                </span>
              </div>
            )}

            {/* Preço */}
            <div className="py-4 border-y border-gray-200">
              <p className="text-4xl font-bold text-primary-600">
                {formatCurrency(product.price)}
              </p>
            </div>

            {/* Descrição */}
            <div>
              <h2 className="font-semibold text-gray-900 mb-2">Descrição</h2>
              <p className="text-gray-600 whitespace-pre-line">
                {product.description || 'Sem descrição disponível.'}
              </p>
            </div>

            {/* Estoque */}
            <div>
              {product.in_stock ? (
                <span className="badge-success">Em estoque ({product.stock_quantity || 0} unidades)</span>
              ) : (
                <span className="badge-error">Esgotado</span>
              )}
            </div>

            {/* Quantidade e Ações */}
            {product.in_stock && (
              <div className="space-y-4">
                {/* Seletor de Quantidade */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantidade
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                        className="p-3 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <FiMinus className="w-4 h-4" />
                      </button>
                      <span className="px-6 py-2 font-semibold">{quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(1)}
                        disabled={quantity >= (product.stock_quantity || 99)}
                        className="p-3 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <FiPlus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-sm text-gray-500">
                      Máx: {product.stock_quantity || 0}
                    </span>
                  </div>
                </div>

                {/* Botões de Ação */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={cartLoading}
                    className="flex-1 btn-secondary flex items-center justify-center gap-2"
                  >
                    <FiShoppingCart className="w-5 h-5" />
                    Adicionar ao Carrinho
                  </button>
                  
                  <button
                    onClick={handleBuyNow}
                    disabled={cartLoading}
                    className="flex-1 btn-primary flex items-center justify-center gap-2"
                  >
                    Comprar Agora
                  </button>
                </div>

                {/* Wishlist */}
                {isAuthenticated && (
                  <button className="w-full btn-secondary flex items-center justify-center gap-2">
                    <FiHeart className="w-5 h-5" />
                    Adicionar à Lista de Desejos
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Seção de Detalhes Adicionais */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Especificações */}
          <div className="card">
            <h2 className="font-semibold text-gray-900 mb-4">Especificações</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Categoria:</span>
                <span className="font-medium">{product.category_name || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">SKU:</span>
                <span className="font-medium">{product.id}</span>
              </div>
            </div>
          </div>

          {/* Envio */}
          <div className="card">
            <h2 className="font-semibold text-gray-900 mb-4">Envio</h2>
            <p className="text-sm text-gray-600">
              Envio rápido para todo o país. Frete calculado no checkout.
            </p>
          </div>

          {/* Garantia */}
          <div className="card">
            <h2 className="font-semibold text-gray-900 mb-4">Garantia</h2>
            <p className="text-sm text-gray-600">
              Garantia de qualidade. Devolução em até 7 dias.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}