import { Link } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-gray-300">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    
                    {/* Coluna 1: Sobre */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Market Lubango</h3>
                        <p className="text-sm text-gray-400 mb-4">
                            Conectando empreendedores locais com clientes em toda Angola. 
                            Sua plataforma de e-commerce favorita!
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-white transition-colors">
                                <FiFacebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="hover:text-white transition-colors">
                                <FiInstagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="hover:text-white transition-colors">
                                <FiTwitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Coluna 2: Links Rápidos */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Links Rápidos</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/products" className="hover:text-white transition-colors">
                                    Todos os Produtos
                                </Link>
                            </li>
                            <li>
                                <Link to="/register?type=seller" className="hover:text-white transition-colors">
                                    Vender no Market Angola
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="hover:text-white transition-colors">
                                    Sobre Nós
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="hover:text-white transition-colors">
                                    Contacto
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Coluna 3: Ajuda & Suporte */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Ajuda & Suporte</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/faq" className="hover:text-white transition-colors">
                                    Perguntas Frequentes
                                </Link>
                            </li>
                            <li>
                                <Link to="/shipping" className="hover:text-white transition-colors">
                                    Envios e Entregas
                                </Link>
                            </li>
                            <li>
                                <Link to="/returns" className="hover:text-white transition-colors">
                                    Devoluções
                                </Link>
                            </li>
                            <li>
                                <Link to="/privacy" className="hover:text-white transition-colors">
                                    Política de Privacidade
                                </Link>
                            </li>
                            <li>
                                <Link to="/terms" className="hover:text-white transition-colors">
                                    Termos de Uso
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Coluna 4: Contacto */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Contacto</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start space-x-3">
                                <FiMapPin className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                                <span>Rua Principal, Lubango, Angola</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FiPhone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                                <span>+244 9xx xxx xxx</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FiMail className="w-5 h-5 text-primary-400 flex-shrink-0" />
                                <span>suporte@marketlubango.ao</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <p className="text-sm text-gray-400">
                            © {currentYear} Market Lubango. Todos os direitos reservados.
                        </p>
                        <div className="flex items-center space-x-6 text-sm text-gray-400">
                            <span>Desenvolvido com ❤️ em Angola</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
