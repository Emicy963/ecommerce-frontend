import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiHeart, FiShoppingCart, FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";
import { getWishlist, toggleWishlist } from "../services/productService";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/formatters";
import { getErrorMessage } from "../services/api";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  
  const { addToCart } = useCart();

  // ==========================================
  // CARREGAR WISHLIST
  // ==========================================
  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = async () => {
    try {
      setLoading(true);
      const data = await getWishlist();
      setWishlist(data);
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // REMOVER DA WISHLIST
  // ==========================================
  const handleRemove = async (productId) => {
    try {
      setRemovingId(productId);
      await toggleWishlist(productId);
      
      // Atualizar lista localmente
      setWishlist(wishlist.filter(item => item.product.id !== productId));
      
      toast.success('Removido da lista de desejos');
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setRemovingId(null);
    }
  };

  // ==========================================
  // ADICIONAR AO CARRINHO
  // ==========================================
  const handleAddToCart = async (productId) => {
    await addToCart(productId, 1);
  };

  // ==========================================
  // LOADING STATE
  // ==========================================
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
            Lista de Desejos
          </h1>
          <p className="text-gray-600">
            Seus produtos favoritos salvos
          </p>
        </div>

        {/* Lista de Produtos */}
        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((item) => {
              const product = item.product;
              const imageUrl = product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400';
              
              return (
                <div key={product.id} className="card p-0 overflow-hidden group hover:shadow-lg transition-shadow">
                  <Link to={`/products/${product.slug}`}>
                    {/* Imagem */}
                    <div className="relative h-48 bg-gray-100 overflow-hidden">
                      <img
                        src={imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400';
                        }}
                      />
                      
                      {/* Badge de Estoque */}
                      {!product.in_stock && (
                        <div className="absolute top-2 left-2">
                          <span className="badge-error">Esgotado</span>
                        </div>
                      )}
                    </div>

                    {/* Informações */}
                    <div className="p-4">
                      <p className="text-xs text-gray-500 mb-1">{product.store_name}</p>
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[48px]">
                        {product.name}
                      </h3>
                      <p className="text-xl font-bold text-primary-600">
                        {formatCurrency(product.price)}
                      </p>
                    </div>
                  </Link>

                  {/* Ações */}
                  <div className="p-4 pt-0 flex gap-2">
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      disabled={!product.in_stock}
                      className="flex-1 btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <FiShoppingCart className="w-4 h-4" />
                      {product.in_stock ? 'Adicionar' : 'Esgotado'}
                    </button>
                    
                    <button
                      onClick={() => handleRemove(product.id)}
                      disabled={removingId === product.id}
                      className="btn-secondary p-2 flex items-center justify-center"
                      title="Remover da lista"
                    >
                      <FiTrash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Estado Vazio
          <div className="card text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiHeart className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Sua lista de desejos está vazia
            </h3>
            <p className="text-gray-600 mb-6">
              Adicione produtos aos seus favoritos para vê-los aqui
            </p>
            <Link to="/products" className="btn-primary inline-block">
              Explorar Produtos
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
