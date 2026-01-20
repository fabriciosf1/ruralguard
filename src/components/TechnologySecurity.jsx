import React from 'react';
import { Lock, Server, FileCheck, Eye, ShieldCheck } from 'lucide-react';

const TechnologySecurity = () => {
    return (
        <section className="py-24 bg-background border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Segurança de Dados e Auditoria</h2>
                        <p className="text-lg text-gray-400 mb-8">
                            Nossa plataforma é construída sobre três pilares fundamentais: integridade, privacidade e transparência.
                            Seus dados são protegidos com a mesma tecnologia usada por grandes bancos.
                        </p>

                        <ul className="space-y-6">
                            <li className="flex items-start">
                                <div className="flex-shrink-0">
                                    <Lock className="w-6 h-6 text-green-500" />
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-bold text-white">Criptografia de Ponta a Ponta</h4>
                                    <p className="text-gray-500 text-sm">Todas as informações sensíveis são criptografadas antes de serem armazenadas.</p>
                                </div>
                            </li>

                            <li className="flex items-start">
                                <div className="flex-shrink-0">
                                    <FileCheck className="w-6 h-6 text-green-500" />
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-bold text-white">Auditoria Completa</h4>
                                    <p className="text-gray-500 text-sm">Cada ação no sistema gera um registro imutável, garantindo rastreabilidade total.</p>
                                </div>
                            </li>

                            <li className="flex items-start">
                                <div className="flex-shrink-0">
                                    <Server className="w-6 h-6 text-green-500" />
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-bold text-white">Infraestrutura Robusta</h4>
                                    <p className="text-gray-500 text-sm">Servidores de alta disponibilidade com backups automáticos e redundância.</p>
                                </div>
                            </li>

                            <li className="flex items-start">
                                <div className="flex-shrink-0">
                                    <Eye className="w-6 h-6 text-green-500" />
                                </div>
                                <div className="ml-4">
                                    <h4 className="text-lg font-bold text-white">Controle de Visibilidade</h4>
                                    <p className="text-gray-500 text-sm">Você decide quem vê seus dados. Ocorrências podem ser públicas ou restritas.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="mt-12 lg:mt-0 relative">
                        <div className="absolute inset-0 bg-primary/20 blur-3xl opacity-30 rounded-full"></div>
                        <div className="relative bg-surface border border-white/10 rounded-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                            <div className="font-mono text-xs text-green-500 mb-4 bg-black/50 p-4 rounded-lg overflow-hidden">
                                <p className="opacity-50"># Audit Log Sample</p>
                                <p><span className="text-blue-400">TIMESTAMP</span> | <span className="text-yellow-400">USER_ID</span> | <span className="text-purple-400">ACTION</span> | <span className="text-red-400">STATUS</span></p>
                                <p>2023-10-27 10:45:22 | admin_01 | ACCESS_DATA | SUCCESS</p>
                                <p>2023-10-27 10:48:11 | user_882 | CREATE_OCCUR | SUCCESS</p>
                                <p>2023-10-27 10:52:05 | user_991 | LOGIN_FAIL | <span className="text-red-500">DENIED</span></p>
                                <p className="animate-pulse">_</p>
                            </div>
                            <div className="flex items-center justify-center p-8 border-2 border-dashed border-white/10 rounded-lg">
                                <ShieldCheck className="w-24 h-24 text-white/20" />
                            </div>
                            <p className="text-center text-sm text-gray-500 mt-4">Monitoramento contínuo de ameaças</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechnologySecurity;
