import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {  FiPlus, FiEdit, FiTrash2, FiSearch, FiPackage } from "react-icons/fi";
import { toast } from "react-toastify";
import { getSellerProducts, deleteProduct } from "../../services/productService";
import { formatCurrency } from "../../utils/formatters";
import { getErrorMessage } from "../../services/api";

export default function SellerProducts() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  // CARREGAR PRODUTOS
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getSellerProducts();
      setProducts(data);
      setFilteredProducts(data);
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // BUSCAR PRODUTOS
  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);
    }
  }, [searchQuery, products]);

  // DELETAR PRODUTO
  const handleDelete = async (slug, name) => {
    if (!window.confirm(`Deseja realmente excluir "${name}"?`)) {
      return;
    }

    try {
      setDeletingId(slug);
      await deleteProduct(slug);
      
      // Atualizar lista localmente
      const updated = products.filter(p => p.slug !== slug);
      setProducts(updated);
      setFilteredProducts(updated);
      
      toast.success('Produto excluído com sucesso!');
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setDeletingId(null);
    }
  };

  // LOADING STATE
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 page-transition">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-48"></div>
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg"></div>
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Meus Produtos
            </h1>
            <p className="text-gray-600">
              Gerencie seu catálogo de produtos
            </p>
          </div>
          <Link
            to="/seller/products/create"
            className="btn-primary flex items-center justify-center gap-2"
          >
            <FiPlus className="w-5 h-5" />
            Adicionar Produto
          </Link>
        </div>

        {/* Busca */}
        <div className="card mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar produtos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-10 w-full"
            />
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>

        {/* Lista de Produtos */}
        {filteredProducts.length > 0 ? (
          <div className="space-y-4">
            {filteredProducts.map((product) => {
              const imageUrl = product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400';
              
              return (
                <div key={product.id} className="card hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row gap-4">
                    
                    {/* Imagem */}
                    <div className="w-full sm:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400';
                        }}
                      />
                    </div>

                    {/* Informações */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-lg mb-1">
                            {product.name}
                          </h3>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {product.description || 'Sem descrição'}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-3">
                        {/* Preço */}
                        <div>
                          <p className="text-sm text-gray-500">Preço</p>
                          <p className="font-bold text-primary-600">
                            {formatCurrency(product.price)}
                          </p>
                        </div>

                        {/* Estoque */}
                        <div>
                          <p className="text-sm text-gray-500">Estoque</p>
                          <p className={`font-semibold ${
                            product.stock_quantity > 10 
                              ? 'text-green-600' 
                              : product.stock_quantity > 0 
                                ? 'text-yellow-600' 
                                : 'text-red-600'
                          }`}>
                            {product.stock_quantity} unidades
                          </p>
                        </div>

                        {/* Status */}
                        <div>
                          <p className="text-sm text-gray-500">Status</p>
                          {product.in_stock ? (
                            <span className="badge-success">Em Estoque</span>
                          ) : (
                            <span className="badge-error">Esgotado</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Ações */}
                    <div className="flex sm:flex-col gap-2">
                      <Link
                        to={`/seller/products/edit/${product.slug}`}
                        className="btn-secondary flex items-center justify-center gap-2 flex-1 sm:flex-none"
                      >
                        <FiEdit className="w-4 h-4" />
                        Editar
                      </Link>
                      <button
                        onClick={() => handleDelete(product.slug, product.name)}
                        disabled={deletingId === product.slug}
                        className="btn-secondary flex items-center justify-center gap-2 text-red-600 hover:bg-red-50 flex-1 sm:flex-none disabled:opacity-50"
                      >
                        <FiTrash2 className="w-4 h-4" />
                        Excluir
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Estado Vazio
          <div className="card text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiPackage className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {searchQuery ? 'Nenhum produto encontrado' : 'Nenhum produto cadastrado'}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchQuery 
                ? 'Tente buscar por outro termo'
                : 'Comece adicionando produtos à sua loja'}
            </p>
            {searchQuery ? (
              <button
                onClick={() => setSearchQuery('')}
                className="btn-secondary"
              >
                Limpar Busca
              </button>
            ) : (
              <Link
                to="/seller/products/create"
                className="btn-primary inline-flex items-center gap-2"
              >
                <FiPlus className="w-5 h-5" />
                Adicionar Primeiro Produto
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
