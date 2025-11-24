import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { FiSave, FiShoppingBag } from "react-icons/fi";
import { toast } from "react-toastify";
import api, { getErrorMessage } from "../../services/api";

export default function ManageStore() {
  const [loading, setLoading] = useState(false);
  const [loadingStore, setLoadingStore] = useState(true);
  const [hasStore, setHasStore] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: '',
      description: ''
    }
  });

  // CARREGAR DADOS DA LOJA
  useEffect(() => {
    loadStore();
  }, []);

  const loadStore = async () => {
    try {
      setLoadingStore(true);
      const response = await api.get('/auth/store/');
      
      if (response.data) {
        setHasStore(true);
        setValue('name', response.data.name || '');
        setValue('description', response.data.description || '');
      }
    } catch (error) {
      // Se erro 404, não tem loja ainda
      if (error.response?.status === 404) {
        setHasStore(false);
      } else {
        const message = getErrorMessage(error);
        toast.error(message);
      }
    } finally {
      setLoadingStore(false);
    }
  };

  // CRIAR/ATUALIZAR LOJA
  const onSubmit = async (data) => {
    try {
      setLoading(true);

      if (hasStore) {
        // Atualizar loja existente
        await api.put('/auth/store/', data);
        toast.success('Loja atualizada com sucesso!');
      } else {
        // Criar nova loja
        await api.post('/auth/store/create/', data);
        setHasStore(true);
        toast.success('Loja criada com sucesso!');
      }
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // LOADING STATE
  if (loadingStore) {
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {hasStore ? 'Gerenciar Loja' : 'Criar Loja'}
          </h1>
          <p className="text-gray-600">
            {hasStore 
              ? 'Atualize as informações da sua loja' 
              : 'Crie sua loja para começar a vender'}
          </p>
        </div>

        {/* Status da Loja */}
        {!hasStore && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <FiShoppingBag className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yellow-900 mb-1">
                  Você ainda não tem uma loja
                </h3>
                <p className="text-sm text-yellow-800">
                  Crie sua loja preenchendo o formulário abaixo para começar a adicionar produtos e receber pedidos.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Formulário */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="card space-y-6">
            
            {/* Nome da Loja */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome da Loja *
              </label>
              <input
                type="text"
                className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                placeholder="Ex: Tech Store Angola"
                {...register('name', {
                  required: 'Nome da loja é obrigatório',
                  minLength: {
                    value: 3,
                    message: 'Mínimo 3 caracteres'
                  },
                  maxLength: {
                    value: 100,
                    message: 'Máximo 100 caracteres'
                  }
                })}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
              )}
              <p className="mt-1 text-sm text-gray-500">
                O nome da sua loja será exibido em todos os seus produtos
              </p>
            </div>

            {/* Descrição da Loja */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descrição da Loja
              </label>
              <textarea
                rows={5}
                className={`input-field ${errors.description ? 'border-red-500' : ''}`}
                placeholder="Descreva sua loja, os tipos de produtos que vende, diferenciais, etc."
                {...register('description', {
                  maxLength: {
                    value: 500,
                    message: 'Máximo 500 caracteres'
                  }
                })}
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
              )}
              <p className="mt-1 text-sm text-gray-500">
                Uma boa descrição ajuda os clientes a conhecerem sua loja
              </p>
            </div>

            {/* Informações Adicionais */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">
                💡 Dicas para sua loja:
              </h3>
              <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                <li>Escolha um nome único e fácil de lembrar</li>
                <li>Descreva claramente o que você vende</li>
                <li>Destaque seus diferenciais</li>
                <li>Mantenha as informações sempre atualizadas</li>
              </ul>
            </div>

            {/* Botão de Salvar */}
            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex items-center gap-2"
              >
                <FiSave className="w-5 h-5" />
                {loading 
                  ? (hasStore ? 'Atualizando...' : 'Criando...') 
                  : (hasStore ? 'Atualizar Loja' : 'Criar Loja')
                }
              </button>
            </div>
          </div>
        </form>

        {/* Estatísticas da Loja (se já tiver loja) */}
        {hasStore && (
          <div className="card mt-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Informações da Loja
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Status</p>
                <p className="font-semibold text-green-600">Ativa</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Tipo de Conta</p>
                <p className="font-semibold text-gray-900">Vendedor</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Visibilidade</p>
                <p className="font-semibold text-gray-900">Pública</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
