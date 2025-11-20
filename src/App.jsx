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

// Páginas do Cliente
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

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
          <Route path="/products" element={<Layout><ProductList /></Layout>} />
          <Route path="/products/:slug" element={<Layout><ProductDetail /></Layout>} />
          <Route path="/cart" element={<Layout><Cart /></Layout>} />
          
          {/* ==========================================
              ROTAS PROTEGIDAS - CLIENTE
          ========================================== */}
          <Route
            path="/checkout"
            element={
              <PrivateRoute>
                <Layout><Checkout /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <PrivateRoute>
                <Layout><ComingSoon title="Meus Pedidos" /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/orders/:orderNumber"
            element={
              <PrivateRoute>
                <Layout><ComingSoon title="Detalhes do Pedido" /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Layout><ComingSoon title="Meu Perfil" /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <PrivateRoute>
                <Layout><ComingSoon title="Lista de Desejos" /></Layout>
              </PrivateRoute>
            }
          />

          {/* ==========================================
              ROTAS PROTEGIDAS - VENDEDOR
          ========================================== */}
          <Route
            path="/seller/dashboard"
            element={
              <PrivateRoute requiredType="seller">
                <Layout><ComingSoon title="Dashboard do Vendedor" /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/seller/products"
            element={
              <PrivateRoute requiredType="seller">
                <Layout><ComingSoon title="Meus Produtos" /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/seller/orders"
            element={
              <PrivateRoute requiredType="seller">
                <Layout><ComingSoon title="Pedidos Recebidos" /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/seller/store"
            element={
              <PrivateRoute requiredType="seller">
                <Layout><ComingSoon title="Minha Loja" /></Layout>
              </PrivateRoute>
            }
          />

          {/* ==========================================
              ROTAS PROTEGIDAS - ADMIN
          ========================================== */}
          <Route
            path="/admin/sellers"
            element={
              <PrivateRoute requiredType="admin">
                <Layout><ComingSoon title="Aprovar Vendedores" /></Layout>
              </PrivateRoute>
            }
          />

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
