import { Link } from "react-router-dom";
import { FiShoppingBag, FiTruck, FiShield, FiAward } from "react-icons/fi";

export default function Home() {
  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Compre e Venda no Maior Marketplace de Angola
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Conectamos empreendedores locais com clientes em todo o país. 
                Produtos de qualidade, entregas rápidas e pagamento seguro.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                  Ver Produtos
                </Link>
                <Link to="/register?type=seller" className="btn-secondary border-white text-white hover:bg-white/10">
                  Vender Agora
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <img 
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600" 
                  alt="Shopping" 
                  className="rounded-lg shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Por que escolher o Market Lubango?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oferecemos a melhor experiência de compra e venda online em Angola
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="card text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiShoppingBag className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Variedade de Produtos
              </h3>
              <p className="text-gray-600">
                Milhares de produtos de vendedores locais confiáveis
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiTruck className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Entrega Rápida
              </h3>
              <p className="text-gray-600">
                Receba seus produtos rapidamente em todo o país
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiShield className="w-8 h-8 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Pagamento Seguro
              </h3>
              <p className="text-gray-600">
                Suas transações protegidas com tecnologia de ponta
              </p>
            </div>

            {/* Feature 4 */}
            <div className="card text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiAward className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Qualidade Garantida
              </h3>
              <p className="text-gray-600">
                Vendedores verificados e produtos de qualidade
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section para Vendedores */}
      <section className="py-16 bg-gradient-to-r from-accent-500 to-accent-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Quer vender seus produtos online?
          </h2>
          <p className="text-xl text-accent-100 mb-8 max-w-2xl mx-auto">
            Crie sua loja virtual gratuitamente e alcance milhares de clientes em Angola
          </p>
          <Link 
            to="/register?type=seller" 
            className="inline-block btn-primary bg-white text-accent-600 hover:bg-gray-100"
          >
            Começar a Vender
          </Link>
        </div>
      </section>

      {/* Categorias Populares (Placeholder) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Categorias Populares
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {['Eletrónicos', 'Moda', 'Casa', 'Beleza', 'Desporto', 'Livros'].map((category) => (
              <Link
                key={category}
                to="/products"
                className="card text-center hover:shadow-lg transition-shadow group"
              >
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-primary-100 transition-colors">
                  <FiShoppingBag className="w-10 h-10 text-gray-600 group-hover:text-primary-600 transition-colors" />
                </div>
                <h3 className="font-medium text-gray-900">{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
