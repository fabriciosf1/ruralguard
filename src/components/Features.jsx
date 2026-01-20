import React from 'react';
import { Bell, Map, ShieldCheck, UserCheck, BarChart3, Lock } from 'lucide-react';

const features = [
    {
        icon: UserCheck,
        title: "Verificação Rigorosa",
        description: "Cada produtor e autoridade passa por validação de CPF e documentos antes de acessar a rede."
    },
    {
        icon: Bell,
        title: "Alertas em Tempo Real",
        description: "Notificações instantâneas de ocorrências para vizinhos e polícia via app e SMS."
    },
    {
        icon: Map,
        title: "Geolocalização Precisa",
        description: "Registro de fazendas e ocorrências com coordenadas exatas para facilitar a chegada das autoridades."
    },
    {
        icon: ShieldCheck,
        title: "Acesso por Perfil",
        description: "Níveis de acesso diferenciados para produtores, gerentes de fazenda e autoridades policiais."
    },
    {
        icon: BarChart3,
        title: "Inteligência de Dados",
        description: "Relatórios e estatísticas sobre tipos de crimes e regiões mais afetadas."
    },
    {
        icon: Lock,
        title: "Privacidade e Segurança",
        description: "Dados sensíveis criptografados e visibilidade controlada pelo usuário."
    }
];

const Features = () => {
    return (
        <section id="features" className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <span className="text-primary font-semibold tracking-wider uppercase text-sm">Funcionalidades</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">Tecnologia a Serviço da Vida</h2>
                    <p className="max-w-2xl mx-auto text-lg text-gray-400">
                        Ferramentas desenvolvidas especificamente para as necessidades de segurança do agronegócio.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="p-8 bg-surface rounded-xl border border-white/5 hover:border-primary/30 hover:bg-white/5 transition-all duration-300 group">
                            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <feature.icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
