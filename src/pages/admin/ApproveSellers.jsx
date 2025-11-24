import { useState, useEffect } from "react";
import { FiCheck, FiX, FiUser, FiMail, FiCalendar } from "react-icons/fi";
import { toast } from "react-toastify";
import api, { getErrorMessage } from "../../services/api";
import { formatDateTime } from "../../utils/formatters";

export default function ApproveSellers() {
  const [pendingSellers, setPendingSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  // CARREGAR VENDEDORES PENDENTES
  useEffect(() => {
    loadPendingSellers();
  }, []);

  const loadPendingSellers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/auth/admin/pending-sellers/');
      setPendingSellers(response.data);
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // APROVAR VENDEDOR
  const handleApprove = async (userId, userName) => {
    if (!window.confirm(`Deseja aprovar ${userName} como vendedor?`)) {
      return;
    }

    try {
      setProcessingId(userId);
      await api.post(`/auth/admin/approve-seller/${userId}/`);
      
      // Remover da lista
      setPendingSellers(pendingSellers.filter(seller => seller.id !== userId));
      
      toast.success(`${userName} aprovado com sucesso!`);
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setProcessingId(null);
    }
  };

  // REPROVAR VENDEDOR
  const handleReject = async (userId, userName) => {
    if (!window.confirm(`Deseja reprovar a solicitação de ${userName}?`)) {
      return;
    }

    try {
      setProcessingId(userId);
      
      // API para reprovar (Criar no backend)
      // await api.post(`/auth/admin/reject-seller/${userId}/`);
      
      // Por enquanto, apenas remove da lista localmente
      setPendingSellers(pendingSellers.filter(seller => seller.id !== userId));
      
      toast.info(`Solicitação de ${userName} recusada`);
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setProcessingId(null);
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
            Aprovar Vendedores
          </h1>
          <p className="text-gray-600">
            Gerencie solicitações de vendedores pendentes
          </p>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <p className="text-blue-100 text-sm mb-1">Solicitações Pendentes</p>
            <p className="text-3xl font-bold">{pendingSellers.length}</p>
          </div>
          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <p className="text-green-100 text-sm mb-1">Aprovadas Hoje</p>
            <p className="text-3xl font-bold">0</p>
          </div>
          <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <p className="text-purple-100 text-sm mb-1">Total de Vendedores</p>
            <p className="text-3xl font-bold">--</p>
          </div>
        </div>

        {/* Lista de Vendedores Pendentes */}
        {pendingSellers.length > 0 ? (
          <div className="space-y-4">
            {pendingSellers.map((seller) => (
              <div key={seller.id} className="card hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  
                  {/* Avatar e Info */}
                  <div className="flex items-start gap-4 flex-1">
                    {/* Avatar */}
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-primary-600">
                        {seller.first_name?.[0]?.toUpperCase() || seller.username?.[0]?.toUpperCase()}
                      </span>
                    </div>

                    {/* Informações */}
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {seller.first_name} {seller.last_name}
                      </h3>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <FiUser className="w-4 h-4" />
                          <span>@{seller.username}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <FiMail className="w-4 h-4" />
                          <span>{seller.email}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <FiCalendar className="w-4 h-4" />
                          <span>Registrado em: {formatDateTime(seller.date_joined)}</span>
                        </div>
                      </div>

                      {/* Loja (se tiver) */}
                      {seller.store_name && (
                        <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <p className="text-sm font-semibold text-blue-900 mb-1">
                            🏪 Loja: {seller.store_name}
                          </p>
                          {seller.store_description && (
                            <p className="text-sm text-blue-800 line-clamp-2">
                              {seller.store_description}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Ações */}
                  <div className="flex flex-col gap-3 lg:min-w-[200px]">
                    <button
                      onClick={() => handleApprove(seller.id, seller.first_name)}
                      disabled={processingId === seller.id}
                      className="btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <FiCheck className="w-5 h-5" />
                      Aprovar
                    </button>
                    
                    <button
                      onClick={() => handleReject(seller.id, seller.first_name)}
                      disabled={processingId === seller.id}
                      className="btn-secondary text-red-600 hover:bg-red-50 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <FiX className="w-5 h-5" />
                      Recusar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Estado Vazio
          <div className="card text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FiCheck className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhuma solicitação pendente
            </h3>
            <p className="text-gray-600 mb-6">
              Todos os vendedores foram processados! 🎉
            </p>
          </div>
        )}

        {/* Informações Adicionais */}
        <div className="mt-8 card bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-3">
            ℹ️ Como funciona a aprovação:
          </h3>
          <ul className="text-sm text-blue-800 space-y-2 list-disc list-inside">
            <li>Revise as informações do vendedor antes de aprovar</li>
            <li>Ao aprovar, o vendedor poderá adicionar produtos e vender na plataforma</li>
            <li>Ao recusar, a solicitação será removida (o usuário pode tentar novamente)</li>
            <li>Vendedores aprovados recebem notificação por email (se configurado)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
