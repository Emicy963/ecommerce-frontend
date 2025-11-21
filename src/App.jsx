import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Contexts
import { AuthProvider, useAuth } from "./context/AuthContext";

// Layout
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

// Páginas Públicas
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Placeholder temporário para páginas ainda não criadas
function ComingSoon({ title }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
        <p className="text-gray-600">Em desenvolvimento... 🚧</p>
      </div>
    </div>
  );
}

// COMPONENTE DE ROTA PROTEGIDA
function PrivateRoute({ children, requiredType }) {
  const { isAuthenticated, user, loading } = useAuth();

  // Aguardar verificação de autenticação
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  // Não autenticado: redirecionar para login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Verificar tipo de usuário se necessário
  if (requiredType && user?.user_type !== requiredType) {
    return <Navigate to="/" replace />;
  }

  return children;
}

// LAYOUT PRINCIPAL COM HEADER E FOOTER
function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}

// COMPONENTE PRINCIPAL
function App() {
  return (
    <Router>
      <AuthProvider>
        {/* Notificações Toast */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />

        <Routes>
          {/* ==========================================
              ROTAS PÚBLICAS (SEM LAYOUT)
          ========================================== */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ==========================================
              ROTAS COM LAYOUT
          ========================================== */}
          <Route path="/" element={<Layout><Home /></Layout>} />

          {/* ==========================================
              ROTA 404
          ========================================== */}
          <Route
            path="*"
            element={
              <Layout>
                <div className="min-h-screen flex items-center justify-center bg-gray-50">
                  <div className="text-center">
                    <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                    <p className="text-xl text-gray-600 mb-8">Página não encontrada</p>
                    <a href="/" className="btn-primary">
                      Voltar ao Início
                    </a>
                  </div>
                </div>
              </Layout>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
