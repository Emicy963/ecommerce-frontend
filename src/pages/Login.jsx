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
}
