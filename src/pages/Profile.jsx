import { useState } from "react";
import { useForm } from "react-hook-form";
import { FiUser, FiMail, FiPhone, FiMapPin, FiSave, FiLock } from "react-icons/fi";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import api, { getErrorMessage } from "../services/api";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('info'); // info, password

  // Form para informações pessoais
  const {
    register: registerInfo,
    handleSubmit: handleSubmitInfo,
    formState: { errors: errorsInfo }
  } = useForm({
    defaultValues: {
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || ''
    }
  });

  // Form para senha
  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    watch,
    reset,
    formState: { errors: errorsPassword }
  } = useForm();

  const newPassword = watch('new_password');

  // ==========================================
  // ATUALIZAR INFORMAÇÕES PESSOAIS
  // ==========================================
  const onSubmitInfo = async (data) => {
    try {
      setLoading(true);
      
      await api.put('/auth/profile/', data);
      
      // Atualizar contexto
      await updateProfile();
      
      toast.success('Perfil atualizado com sucesso!');
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // ALTERAR SENHA
  // ==========================================
  const onSubmitPassword = async (data) => {
    try {
      setLoading(true);
      
      await api.post('/auth/change-password/', {
        old_password: data.old_password,
        new_password: data.new_password
      });
      
      toast.success('Senha alterada com sucesso!');
      reset();
    } catch (error) {
      const message = getErrorMessage(error);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 page-transition">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Meu Perfil
          </h1>
          <p className="text-gray-600">
            Gerencie suas informações pessoais e configurações
          </p>
        </div>

        {/* Card do Usuário */}
        <div className="card mb-6 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-3xl font-bold">
                {user?.first_name?.[0]?.toUpperCase() || user?.username?.[0]?.toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-1">
                {user?.first_name} {user?.last_name}
              </h2>
              <p className="text-primary-100">@{user?.username}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="badge bg-white/20 text-white border-white/30">
                  {user?.user_type === 'buyer' && 'Comprador'}
                  {user?.user_type === 'seller' && 'Vendedor'}
                  {user?.user_type === 'admin' && 'Administrador'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab('info')}
              className={`pb-4 px-1 border-b-2 font-medium transition-colors ${
                activeTab === 'info'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <FiUser className="w-5 h-5" />
                Informações Pessoais
              </div>
            </button>
            <button
              onClick={() => setActiveTab('password')}
              className={`pb-4 px-1 border-b-2 font-medium transition-colors ${
                activeTab === 'password'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <FiLock className="w-5 h-5" />
                Segurança
              </div>
            </button>
          </nav>
        </div>

        {/* Conteúdo das Tabs */}
        {activeTab === 'info' ? (
          // ==========================================
          // TAB: INFORMAÇÕES PESSOAIS
          // ==========================================
          <form onSubmit={handleSubmitInfo(onSubmitInfo)}>
            <div className="card space-y-6">
              
              {/* Nome */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primeiro Nome *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FiUser className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className={`input-field pl-10 ${errorsInfo.first_name ? 'border-red-500' : ''}`}
                      {...registerInfo('first_name', {
                        required: 'Campo obrigatório'
                      })}
                    />
                  </div>
                  {errorsInfo.first_name && (
                    <p className="mt-1 text-sm text-red-600">{errorsInfo.first_name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sobrenome *
                  </label>
                  <input
                    type="text"
                    className={`input-field ${errorsInfo.last_name ? 'border-red-500' : ''}`}
                    {...registerInfo('last_name', {
                      required: 'Campo obrigatório'
                    })}
                  />
                  {errorsInfo.last_name && (
                    <p className="mt-1 text-sm text-red-600">{errorsInfo.last_name.message}</p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiMail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    className={`input-field pl-10 ${errorsInfo.email ? 'border-red-500' : ''}`}
                    {...registerInfo('email', {
                      required: 'Campo obrigatório',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Email inválido'
                      }
                    })}
                  />
                </div>
                {errorsInfo.email && (
                  <p className="mt-1 text-sm text-red-600">{errorsInfo.email.message}</p>
                )}
              </div>

              {/* Telefone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Telefone
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiPhone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    placeholder="+244 923 456 789"
                    className="input-field pl-10"
                    {...registerInfo('phone')}
                  />
                </div>
              </div>

              {/* Endereço */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Endereço
                </label>
                <div className="relative">
                  <div className="absolute top-3 left-3 pointer-events-none">
                    <FiMapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Rua, número, bairro, cidade..."
                    className="input-field pl-10"
                    {...registerInfo('address')}
                  />
                </div>
              </div>

              {/* Botão Salvar */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary flex items-center gap-2"
                >
                  <FiSave className="w-5 h-5" />
                  {loading ? 'Salvando...' : 'Salvar Alterações'}
                </button>
              </div>
            </div>
          </form>
        ) : (
          // ==========================================
          // TAB: SEGURANÇA (ALTERAR SENHA)
          // ==========================================
          <form onSubmit={handleSubmitPassword(onSubmitPassword)}>
            <div className="card space-y-6">
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Dica de segurança:</strong> Use uma senha forte com pelo menos 8 caracteres, incluindo letras maiúsculas, minúsculas e números.
                </p>
              </div>

              {/* Senha Atual */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Senha Atual *
                </label>
                <input
                  type="password"
                  className={`input-field ${errorsPassword.old_password ? 'border-red-500' : ''}`}
                  {...registerPassword('old_password', {
                    required: 'Campo obrigatório'
                  })}
                />
                {errorsPassword.old_password && (
                  <p className="mt-1 text-sm text-red-600">{errorsPassword.old_password.message}</p>
                )}
              </div>

              {/* Nova Senha */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nova Senha *
                </label>
                <input
                  type="password"
                  className={`input-field ${errorsPassword.new_password ? 'border-red-500' : ''}`}
                  {...registerPassword('new_password', {
                    required: 'Campo obrigatório',
                    minLength: {
                      value: 8,
                      message: 'Mínimo 8 caracteres'
                    }
                  })}
                />
                {errorsPassword.new_password && (
                  <p className="mt-1 text-sm text-red-600">{errorsPassword.new_password.message}</p>
                )}
              </div>

              {/* Confirmar Nova Senha */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirmar Nova Senha *
                </label>
                <input
                  type="password"
                  className={`input-field ${errorsPassword.confirm_password ? 'border-red-500' : ''}`}
                  {...registerPassword('confirm_password', {
                    required: 'Campo obrigatório',
                    validate: value => value === newPassword || 'Senhas não coincidem'
                  })}
                />
                {errorsPassword.confirm_password && (
                  <p className="mt-1 text-sm text-red-600">{errorsPassword.confirm_password.message}</p>
                )}
              </div>

              {/* Botão Alterar Senha */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary flex items-center gap-2"
                >
                  <FiLock className="w-5 h-5" />
                  {loading ? 'Alterando...' : 'Alterar Senha'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
