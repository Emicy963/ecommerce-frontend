import { Link } from "react-router-dom";
import { FiShoppingCart, FiHeart } from "react-icons/fi";
import { formatCurrency } from "../../utils/formatters";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { toggleWishlist } from "../../services/productService";
import { toast } from "react-toastify";

/**
 * Card de produto para exibição em grid/lista
 * @param {Object} product - Dados do produto
 */
export default function ProductCard({ product }) {
  const { addToCart, loading: cartLoading } = useCart();
  const { isAuthenticated } = useAuth();

  // Handler para adicionar ao carrinho
  const handleAddToCart = async (e) => {
    e.preventDefault(); // Prevenir navegação do Link
    await addToCart(product.id, 1);
  };

  // Handler para wishlist
  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info('Faça login para adicionar à lista de desejos');
      return;
    }
    
    try {
      const result = await toggleWishlist(product.id);
      if (result.added) {
        toast.success('Adicionado à lista de desejos!');
      } else {
        toast.success('Removido da lista de desejos');
      }
    } catch (error) {
      toast.error('Erro ao atualizar lista de desejos');
    }
  };

  // Imagem placeholder se não houver imagem
  const imageUrl = product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400';

  return (
    <div className="card group hover:shadow-lg transition-all duration-300 overflow-hidden p-0">
      <Link to={`/products/${product.slug}`} className="block">
        {/* Imagem do Produto */}
        <div className="relative h-48 bg-gray-100 overflow-hidden">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400';
            }}
          />
          
          {/* Badge de Status */}
          {!product.in_stock && (
            <div className="absolute top-2 left-2">
              <span className="badge-error">Esgotado</span>
            </div>
          )}
          
          {/* Botão Wishlist */}
          <button
            onClick={handleWishlist}
            className="absolute top-2 right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary-50"
            title="Adicionar à lista de desejos"
          >
            <FiHeart className="w-5 h-5 text-gray-600 hover:text-red-500" />
          </button>
        </div>

        {/* Informações do Produto */}
        <div className="p-4">
          {/* Nome da Loja */}
          <p className="text-xs text-gray-500 mb-1">{product.store_name}</p>
          
          {/* Nome do Produto */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[48px]">
            {product.name}
          </h3>
          
          {/* Preço */}
          <div className="flex items-baseline justify-between mb-3">
            <p className="text-xl font-bold text-primary-600">
              {formatCurrency(product.price)}
            </p>
          </div>
        </div>
      </Link>

      {/* Botão Adicionar ao Carrinho */}
      <div className="px-4 pb-4">
        <button
          onClick={handleAddToCart}
          disabled={!product.in_stock || cartLoading}
          className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <FiShoppingCart className="w-5 h-5" />
          {product.in_stock ? 'Adicionar ao Carrinho' : 'Esgotado'}
        </button>
      </div>
    </div>
  );
}
