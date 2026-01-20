import React from 'react';
import { Shield } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <Shield className="h-8 w-8 text-primary" />
                            <span className="text-xl font-bold tracking-wide text-white">RURAL<span className="text-primary">GUARD</span></span>
                        </div>
                        <p className="text-gray-400 max-w-sm mb-6">
                            Conectando o campo com inteligência, tecnologia e cooperação. Juntos somos mais fortes.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                                <span className="sr-only">Facebook</span>
                                F
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                                <span className="sr-only">Instagram</span>
                                I
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                                <span className="sr-only">Twitter</span>
                                T
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Links Rápidos</h4>
                        <ul className="space-y-3">
                            <li><a href="#problem" className="text-gray-400 hover:text-primary transition-colors">O Problema</a></li>
                            <li><a href="#solution" className="text-gray-400 hover:text-primary transition-colors">Nossa Solução</a></li>
                            <li><a href="#features" className="text-gray-400 hover:text-primary transition-colors">Funcionalidades</a></li>
                            <li><a href="#forms" className="text-gray-400 hover:text-primary transition-colors">Cadastre-se</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Suporte</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Central de Ajuda</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Termos de Uso</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Privacidade</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Contato</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} RuralGuard. Todos os direitos reservados.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span>Feito com segurança para o agronegócio.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
