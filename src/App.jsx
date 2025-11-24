import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Contexts
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

// Layout
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

// Páginas Públicas
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Páginas do Cliente
import ProductList from "./pages/ProductList"
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import Profile from "./pages/Profile";
import Wishlist from "./pages/Wishlist";

// Páginas do Vendedor
import SellerDashboard from "./pages/seller/Dashboard";
import SellerProducts from "./pages/seller/SellerProducts";
import ProductForm from "./pages/seller/ProductForm";
import SellerOrders from "./pages/seller/SellerOrders";
import ManageStore from "./pages/seller/ManageStore";

// Páginas do Admin
import ApproveSellers from "./pages/admin/ApproveSellers";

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
        <CartProvider>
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
                <Layout><Orders /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/orders/:orderNumber"
            element={
              <PrivateRoute>
                <Layout><OrderDetail /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Layout><Profile /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <PrivateRoute>
                <Layout><Wishlist /></Layout>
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
                <Layout><SellerDashboard /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/seller/products"
            element={
              <PrivateRoute requiredType="seller">
                <Layout><SellerProducts /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/seller/products/create"
            element={
              <PrivateRoute requiredType="seller">
                <Layout><ProductForm /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/seller/products/edit/:slug"
            element={
              <PrivateRoute requiredType="seller">
                <Layout><ProductForm /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/seller/orders"
            element={
              <PrivateRoute requiredType="seller">
                <Layout><SellerOrders /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/seller/store"
            element={
              <PrivateRoute requiredType="seller">
                <Layout><ManageStore /></Layout>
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
                <Layout><ApproveSellers /></Layout>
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
      </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
