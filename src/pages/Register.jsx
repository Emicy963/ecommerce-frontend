import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

                    </div>
                </div>
            </div>
        </div>
    )
}