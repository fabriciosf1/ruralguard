import React from 'react';
import { AlertCircle, CheckCircle, Lock, Users, MapPin, Radio } from 'lucide-react';

const ProblemSolution = () => {
    return (
        <section id="problem" className="py-24 bg-surface text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">O Desafio da Segurança Rural</h2>
                    <p className="max-w-3xl mx-auto text-lg text-gray-400">
                        A vastidão do campo e a dificuldade de comunicação criam vulnerabilidades que criminosos exploram diariamente.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Problem Column */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold text-red-500 mb-6 flex items-center">
                            <AlertCircle className="w-6 h-6 mr-2" /> O Cenário Atual
                        </h3>

                        <div className="bg-background p-6 rounded-lg border border-red-900/20 hover:border-red-900/40 transition-colors">
                            <h4 className="text-xl font-semibold text-white mb-2">Isolamento Geográfico</h4>
                            <p>Fazendas distantes e sem vizinhança próxima facilitam a ação de invasores e dificultam o pedido de socorro.</p>
                        </div>

                        <div className="bg-background p-6 rounded-lg border border-red-900/20 hover:border-red-900/40 transition-colors">
                            <h4 className="text-xl font-semibold text-white mb-2">Comunicação Precária</h4>
                            <p>Falta de sinal e canais diretos com a polícia resultam em resposta tardia a ocorrências graves.</p>
                        </div>

                        <div className="bg-background p-6 rounded-lg border border-red-900/20 hover:border-red-900/40 transition-colors">
                            <h4 className="text-xl font-semibold text-white mb-2">Falta de Rastreabilidade</h4>
                            <p>Roubos de máquinas e gado dificilmente são solucionados por falta de registro imediato e integrado.</p>
                        </div>
                    </div>

                    {/* Solution Column */}
                    <div className="space-y-8">
                        <h3 className="text-2xl font-bold text-primary mb-6 flex items-center">
                            <CheckCircle className="w-6 h-6 mr-2" /> A Solução RuralGuard
                        </h3>

                        <div className="bg-background p-6 rounded-lg border border-primary/20 hover:border-primary/40 transition-colors relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Users className="w-16 h-16 text-primary" />
                            </div>
                            <h4 className="text-xl font-semibold text-white mb-2 text-primary">Comunidade Colaborativa</h4>
                            <p>Rede de produtores conectados. Quando um alerta, todos na região ficam cientes e vigilantes.</p>
                        </div>

                        <div className="bg-background p-6 rounded-lg border border-primary/20 hover:border-primary/40 transition-colors relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Radio className="w-16 h-16 text-primary" />
                            </div>
                            <h4 className="text-xl font-semibold text-white mb-2 text-primary">Conexão Direta com a Polícia</h4>
                            <p>Autoridades cadastradas recebem alertas geolocalizados instantaneamente, agilizando o despacho de viaturas.</p>
                        </div>

                        <div className="bg-background p-6 rounded-lg border border-primary/20 hover:border-primary/40 transition-colors relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <MapPin className="w-16 h-16 text-primary" />
                            </div>
                            <h4 className="text-xl font-semibold text-white mb-2 text-primary">Mapeamento de Crimes</h4>
                            <p>Histórico e mapas de calor de ocorrências para inteligência policial e prevenção estratégica.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProblemSolution;
