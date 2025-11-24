import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FiSave, FiArrowLeft } from "react-icons/fi";
import { toast } from "react-toastify";
import { 
    createProduct,
    updateProduct,
    getProductBySlug,
    getCategories
 } from "../../services/productService";
 import { getErrorMessage } from "../../services/api";

export default function ProductForm() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const isEditing = !!slug;

  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loadingProduct, setLoadingProduct] = useState(isEditing);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: '',
      description: '',
      price: '',
      stock_quantity: '',
      in_stock: true,
      category: ''
    }
  });

  // CARREGAR DADOS
  useEffect(() => {
    loadCategories();
    if (isEditing) {
      loadProduct();
    }
  }, [slug]);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Erro ao carregar categorias:', error);
    }
  };

  const loadProduct = async () => {
    try {
      setLoadingProduct(true);
      const product = await getProductBySlug(slug);
      
      // Preencher formulário
      setValue('name', product.name);
      setValue('description', product.description || '');
      setValue('price', product.price);
      setValue('stock_quantity', product.stock_quantity);
      setValue('in_stock', product.in_stock);
      setValue('category', product.category);
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
      navigate('/seller/products');
    } finally {
      setLoadingProduct(false);
    }
  };

  // SUBMIT
  const onSubmit = async (data) => {
    try {
      setLoading(true);

      // Converter valores
      const productData = {
        ...data,
        price: parseFloat(data.price),
        stock_quantity: parseInt(data.stock_quantity),
        category: parseInt(data.category)
      };

      if (isEditing) {
        await updateProduct(slug, productData);
        toast.success('Produto atualizado com sucesso!');
      } else {
        await createProduct(productData);
        toast.success('Produto criado com sucesso!');
      }

      navigate('/seller/products');
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // LOADING PRODUCT STATE
  if (loadingProduct) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/seller/products')}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
          >
            <FiArrowLeft className="w-5 h-5 mr-2" />
            Voltar para Produtos
          </button>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {isEditing ? 'Editar Produto' : 'Adicionar Produto'}
          </h1>
          <p className="text-gray-600">
            {isEditing ? 'Atualize as informações do produto' : 'Preencha os dados do novo produto'}
          </p>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="card space-y-6">
            
            {/* Nome do Produto */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome do Produto *
              </label>
              <input
                type="text"
                className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                placeholder="Ex: Smartphone Samsung Galaxy A54"
                {...register('name', {
                  required: 'Nome é obrigatório',
                  minLength: {
                    value: 3,
                    message: 'Mínimo 3 caracteres'
                  }
                })}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            {/* Descrição */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descrição
              </label>
              <textarea
                rows={4}
                className={`input-field ${errors.description ? 'border-red-500' : ''}`}
                placeholder="Descreva o produto detalhadamente..."
                {...register('description')}
              />
              <p className="mt-1 text-sm text-gray-500">
                Uma boa descrição ajuda os clientes a conhecerem melhor o produto
              </p>
            </div>

            {/* Grid: Preço e Estoque */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Preço */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preço (Kz) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className={`input-field ${errors.price ? 'border-red-500' : ''}`}
                  placeholder="450000.00"
                  {...register('price', {
                    required: 'Preço é obrigatório',
                    min: {
                      value: 0.01,
                      message: 'Preço deve ser maior que zero'
                    }
                  })}
                />
                {errors.price && (
                  <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
                )}
              </div>

              {/* Quantidade em Estoque */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantidade em Estoque *
                </label>
                <input
                  type="number"
                  min="0"
                  className={`input-field ${errors.stock_quantity ? 'border-red-500' : ''}`}
                  placeholder="100"
                  {...register('stock_quantity', {
                    required: 'Quantidade é obrigatória',
                    min: {
                      value: 0,
                      message: 'Quantidade não pode ser negativa'
                    }
                  })}
                />
                {errors.stock_quantity && (
                  <p className="mt-1 text-sm text-red-600">{errors.stock_quantity.message}</p>
                )}
              </div>
            </div>

            {/* Categoria */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoria *
              </label>
              <select
                className={`input-field ${errors.category ? 'border-red-500' : ''}`}
                {...register('category', {
                  required: 'Categoria é obrigatória'
                })}
              >
                <option value="">Selecione uma categoria</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>

            {/* Disponibilidade */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="in_stock"
                className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                {...register('in_stock')}
              />
              <label htmlFor="in_stock" className="ml-2 text-sm text-gray-700">
                Produto disponível para venda
              </label>
            </div>

            {/* Nota sobre Upload de Imagens */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>ℹ️ Nota:</strong> O upload de imagens será implementado em breve. 
                Por enquanto, os produtos usarão imagens placeholder.
              </p>
            </div>

            {/* Botões */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button
                type="button"
                onClick={() => navigate('/seller/products')}
                className="btn-secondary flex-1"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <FiSave className="w-5 h-5" />
                {loading 
                  ? (isEditing ? 'Atualizando...' : 'Criando...') 
                  : (isEditing ? 'Atualizar Produto' : 'Criar Produto')
                }
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
