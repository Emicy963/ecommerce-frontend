import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FiShoppingCart, FiHeart, FiUser, FiMenu, FiX, 
  FiSearch, FiLogOut, FiPackage, FiSettings
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

export default function Header() {
    const navigate = useNavigate();
    const { isAuthenticated, user, logout, isSeller, isAdmin } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    // Handler de busca
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${searchQuery}`);
            setSearchQuery("");
        }
    };

    // Handler de logout
    const handleLogout = () => {
        logout();
        setUserMenuOpen(false);
        navigate("/");
    };

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            {/* Top Bar - Anúncio ou Promo */}
            <div className="bg-primary-600 text-white py-2 text-center text-sm">
                <p>🎉 Frete grátis para compras acima de 50.000 Kz</p>
            </div>

            {/* Main Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                            <FiShoppingCart className="w-6 h-6 text-white" />
                        </div>
                        <div className="hidden sm:block">
                            <span className="text-xl font-bold text-gray-900">Market</span>
                            <span className="text-xl font-bold text-primary-600">Lubango</span>
                        </div>
                    </Link>

                    {/* Search Bar - Desktop */}
                    <div className="hidden md:flex flex-1 max-w-xl mx-8">
                        <form onSubmit={handleSearch} className="w-full">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Buscar produtos..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full px-4 py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                                />
                                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            </div>
                        </form>
                    </div>

                    {/* Actions - Desktop */}
                    <div className="hidden md:flex items-center space-x-6">
                        {/* Wishlist */}
                        {isAuthenticated && (
                            <Link to="/wishlist" className="btn-icon relative">
                                <FiHeart className="w-6 h-6 text-gray-700" />
                                {/* Badge de contagem */}
                            </Link>
                        )}

                        {/* Cart */}
                        <Link to="/cart" className="btn-icon relative">
                            <FiShoppingCart className="w-6 h-6 text-gray-700" />
                            {/* Badge de contagem do carrinho */}
                            <span className="absolute -top-1 -right-1 bg-accent-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                0
                            </span>
                        </Link>

                        {/* User Menu */}
                        {isAuthenticated  ? (
                            <div className="relative">
                                <button
                                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    className="flex items-center space-x-2 btn-icon"
                                >
                                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                                        <span className="text-primary-600 font-semibold">
                                        {   user?.first_name?.[0]?.toUpperCase() || user?.username?.[0]?.toUpperCase()}
                                        </span>
                                    </div>
                                </button>

                                {/* Dropdown Menu */}
                                {userMenuOpen && (
                                    <>
                                        {/* Overlay para fechar ao clicar fora */}
                                        <div
                                            className="fixed inset-0 z-10"
                                            onClick={() => setUserMenuOpen(false)}
                                        />

                                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-2 z-20 border border-gray-200">
                                            {/* User Info */}
                                            <div className="px-4 py-3 border-b border-gray-200">
                                                <p className="text-sm font-medium text-gray-900">
                                                    {user?.first_name} {user?.last_name}
                                                </p>
                                                <p className="text-xs text-gray-500">{user?.email}</p>
                                            </div>

                                            {/* Menu Items */}
                                            <div className="py-1">
                                                <Link
                                                    to="/profile"
                                                    onClick={() => setUserMenuOpen(false)}
                                                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                >
                                                    <FiUser className="mr-3 w-4 h-4" />
                                                    Meu Perfil
                                                </Link>
                                                <Link
                                                    to="/orders"
                                                    onClick={() => setUserMenuOpen(false)}
                                                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                >
                                                    <FiPackage className="mr-3 w-4 h-4" />
                                                    Meus Pedidos
                                                </Link>

                                                {/* Menu do Vendedor */}
                                                {isSeller && (
                                                    <>
                                                        <div className="border-t border-gray-200 my-1"></div>
                                                        <Link
                                                            to="/seller/dashboard"
                                                            onClick={() => setUserMenuOpen(false)}
                                                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                        >
                                                            <FiSettings className="mr-3 w-4 h-4" />
                                                            Painel do Vendedor
                                                        </Link>
                                                    </>
                                                )}

                                                {/* Menu do Admin */}
                                                {isAdmin && (
                                                    <>
                                                        <div className="border-t border-gray-200 my-1"></div>
                                                        <Link
                                                            to="/admin/sellers"
                                                            onClick={() => setUserMenuOpen(false)}
                                                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                        >
                                                            <FiSettings className="mr-3 w-4 h-4" />
                                                            Painel Admin
                                                        </Link>
                                                    </>
                                                )}

                                                <div className="border-t border-gray-200 my-1"></div>

                                                <button
                                                    onClick={handleLogout}
                                                    className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                                >
                                                    <FiLogOut className="mr-3 w-4 h-4" />
                                                    Sair
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link to="/login" className="btn-secondary">
                                    Entrar
                                </Link>
                                <Link to="/register" className="btn-primary">
                                    Criar Conta
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden btn-icon"
                    >
                        {mobileMenuOpen ? (
                            <FiX className="w-6 h-6" />
                        ) : (
                            <FiMenu className="w-6 h-6" />
                        )}
                    </button>
                </div>

                {/* Search Bar - Mobile */}
                <div className="md:hidden py-3">
                    <form onSubmit={handleSearch}>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Buscar produtos..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        </div>
                    </form>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-gray-200 bg-white">
                    <div className="px-4 py-4 space-y-3">
                        {isAuthenticated ? (
                            <>
                                <Link
                                    to="/profile"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block px-3 py-2 rounded-lg hover:bg-gray-100"
                                >
                                    Meu Perfil
                                </Link>
                                <Link
                                    to="/orders"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block px-3 py-2 rounded-lg hover:bg-gray-100"
                                >
                                    Meus Pedidos
                                </Link>
                                <Link
                                    to="/wishlist"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block px-3 py-2 rounded-lg hover:bg-gray-100"
                                >
                                    Lista de Desejos
                                </Link>
                                {isSeller && (
                                    <Link
                                        to="/seller/dashboard"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block px-3 py-2 rounded-lg hover:bg-gray-100"
                                    >
                                        Painel do Vendedor
                                    </Link>
                                )}
                                {isAdmin && (
                                    <Link
                                        to="/admin/sellers"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="block px-3 py-2 rounded-lg hover:bg-gray-100"
                                    >
                                        Painel Admin
                                    </Link>
                                )}
                                <button
                                    onClick={() => {
                                        handleLogout();
                                        setMobileMenuOpen(false);
                                    }}
                                    className="block w-full text-left px-3 py-2 rounded-lg hover:bg-red-50 text-red-600"
                                >
                                    Sair
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block btn-secondary text-center"
                                >
                                    Entrar
                                </Link>
                                <Link
                                    to="/register"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block btn-primary text-center"
                                >
                                    Criar Conta
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
}
