import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiShoppingBag } from 'react-icons/fi';
import { useAuth } from "../context/AuthContext";

export default function Register() {
    const navigate = useNavigate();
    const { register: registerUser, loading } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // React Hook Form
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm({
        defaultValues: {
        user_type: 'buyer' // Padrão: comprador
        }
    });

    // Observar valor da senha para validar confirmação
    const password = watch('password');

    /**
     * Handler do formulário de registro
     */
    const onSubmit = async (data) => {
        const success = await registerUser(data);

        if (success) {
            // Redirecionar para login após registro
            navigate('(/login');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 flex items-center justify-center px-4 py-12">
            <div className="max-w-2xl w-full">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-block p-3 bg-accent-500 rounded-2xl mb-4">
                        <FiShoppingBag className="w-12 h-12 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Crie sua conta
                    </h1>
                    <p className="text-gray-600">
                        Junte-se ao marketplace de Angola
                    </p>
                </div>

                {/* Card do Formulário */}
                <div className="card shadow-xl">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Tipo de Usuário */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">
                                Tipo de conta
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <label className="relative flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                                    <input
                                        type="radio"
                                        value="buyer"
                                        className="sr-only"
                                        {...register('user_type', { required: true })}
                                    />
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                            <FiShoppingBag className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">Comprador</p>
                                            <p className="text-xs text-gray-500">Fazer compras</p>
                                        </div>
                                    </div>
                                    <div className="absolute inset-0 border-2 border-primary-600 rounded-lg opacity-0 peer-checked:opacity-100"></div>
                                </label>

                                <label className="relative flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                                    <input
                                        type="radio"
                                        value="seller"
                                        className="sr-only"
                                        {...register('user_type', { required: true })}
                                    />
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">Vendedor</p>
                                            <p className="text-xs text-gray-500">Vender produtos</p>
                                        </div>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Grid de 2 colunas para nome */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Primeiro Nome */}
                            <div>
                                <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Primeiro nome
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <FiUser className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="first_name"
                                        type="text"
                                        className={`input-field pl-10 ${errors.first_name ? 'border-red-500' : ''}`}
                                        placeholder="João"
                                        {...register('first_name', {
                                        required: 'Campo obrigatório',
                                        minLength: { value: 2, message: 'Mínimo 2 caracteres' }
                                        })}
                                    />
                                </div>
                                {errors.first_name && (
                                    <p className="mt-1 text-sm text-red-600">{errors.first_name.message}</p>
                                )}
                            </div>

                            {/* Sobrenome */}
                            <div>
                                <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-2">
                                    Sobrenome
                                </label>
                                <input
                                    id="last_name"
                                    type="text"
                                    className={`input-field ${errors.last_name ? 'border-red-500' : ''}`}
                                    placeholder="Silva"
                                    {...register('last_name', {
                                        required: 'Campo obrigatório',
                                        minLength: { value: 2, message: 'Mínimo 2 caracteres' }
                                    })}
                                />
                                {errors.last_name && (
                                    <p className="mt-1 text-sm text-red-600">{errors.last_name.message}</p>
                                )}
                            </div>
                        </div>

                        {/* Nome de Usuário */}
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                                Nome de Usuário
                            </label>
                            <input
                                id="username"
                                type="text"
                                className={`input-field ${errors.username ? 'border-red-500' : ''}`}
                                placeholder="joao123"
                                {...register('username', {
                                required: 'Campo obrigatório',
                                minLength: { value: 3, message: 'Mínimo 3 caracteres' },
                                pattern: {
                                    value: /^[a-zA-Z0-9_]+$/,
                                    message: 'Apenas letras, números e underscore'
                                }
                                })}
                            />
                            {errors.username && (
                                <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <FiMail className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    id="email"
                                    type="email"
                                    className={`input-field pl-10 ${errors.email ? 'border-red-500' : ''}`}
                                    placeholder="joao@exemplo.com"
                                    {...register('email', {
                                        required: 'Campo obrigatório',
                                        pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: 'Email inválido'
                                        }
                                })}
                                />
                            </div>
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Grid de 2 colunas para senhas */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Senha */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                    Senha
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <FiLock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        className={`input-field pl-10 pr-10 ${errors.password ? 'border-red-500' : ''}`}
                                        placeholder="••••••••"
                                        {...register('password', {
                                        required: 'Campo obrigatório',
                                        minLength: { value: 8, message: 'Mínimo 8 caracteres' }
                                        })}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    >
                                        {showPassword ? (
                                            <FiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        ) : (
                                            <FiEye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        )}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
                                )}
                            </div>

                            {/* Confirmar Senha */}
                            <div>
                                <label htmlFor="confirm_password" className="block text-sm font-medium text-gray-700 mb-2">
                                    Confirma Senha
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <FiLock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="confirm_password"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        className={`input-field pl-10 pr-10 ${errors.confirm_password ? 'border-red-500' : ''}`}
                                        placeholder="••••••••"
                                        {...register('confirm_password', {
                                        required: 'Campo obrigatório',
                                        validate: value => value === password || 'Senhas não coincidem'
                                        })}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    >
                                        {showConfirmPassword ? (
                                            <FiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        ) : (
                                            <FiEye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                                        )}
                                    </button>
                                </div>
                                {errors.confirm_password && (
                                    <p className="mt-1 text-sm text-red-600">{errors.confirm_password.message}</p>
                                )}
                            </div>
                        </div>

                        {/* Termos */}
                        <div className="flex items-start">
                            <input
                                id="terms"
                                type="checkbox"
                                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
                                {...register('terms', {
                                required: 'Você deve aceitar os termos'
                                })}
                            />
                            <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                                Concordo com os{' '}
                                <Link to="/terms" className="text-primary-600 hover:text-primary-500">
                                    Termos de Uso
                                </Link>{' '}
                                e{' '}
                                <Link to="/privacy" className="text-primary-600 hover:text-primary-500">
                                    Política de Privacidade
                                </Link>
                            </label>
                        </div>
                        {errors.terms && (
                            <p className="text-sm text-red-600">{errors.terms.message}</p>
                        )}

                        {/* Botão de Registro */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                <div className="spinner w-5 h-5 border-2"></div>
                                Criando conta...
                                </>
                            ) : (
                                'Criar Conta'
                            )}
                        </button>
                    </form>

                    {/* Link para Login */}
                    <div className="mt-6">
                        <p className="text-center text-sm text-gray-600">
                            Já tem uma conta?{' '}
                            <Link
                                to="/login"
                                className="font-medium text-primary-600 hover:text-primary-500"
                            >
                                Fazer login
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}