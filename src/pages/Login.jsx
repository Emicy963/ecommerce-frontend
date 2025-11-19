import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login, loading } = useAuth();

    const [showPassword, setShowPassword] = useState(false);

    // React Hook Form
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    // Pegar rota de redirecionamento (se houver)
    const from = location.state?.from?.pathname || '/';

    /**
     * Handler do formulário de login
     */
    const onSubmit = async (data) => {
        const success = await login(data.username, data.password);

        if (success) {
            // Redirecionar para página anterior ou home
            navigate (from, {replace: true});
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 flex items-center justify-center px-4 py-12">
            <div className="max-w-md w-full">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-block p-3 bg-primary-600 rounded-2xl mb-4">
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Bem-vindo de volta!
                    </h1>
                    <p className="text-gray-600">
                        Faça login para continuar suas compras.
                    </p>
                </div>
            </div>
        </div>
    );
}
