import React from 'react';
import { TrendingUp, ShieldCheck, Users, Clock } from 'lucide-react';

const Benefits = () => {
    const benefits = [
        {
            icon: ShieldCheck,
            title: "Maior Proteção Patrimonial",
            text: "Redução significativa de furtos e invasões com a força da comunidade unida."
        },
        {
            icon: Clock,
            title: "Resposta Ágil",
            text: "Diminuição do tempo de resposta da polícia graças à localização precisa."
        },
        {
            icon: Users,
            title: "Força Coletiva",
            text: "Produtores vizinhos conectados criam uma malha de segurança impenetrável."
        },
        {
            icon: TrendingUp,
            title: "Valorização da Propriedade",
            text: "Regiões mais seguras atraem investimentos e valorizam a terra."
        }
    ];

    return (
        <section className="py-24 bg-surface relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Por que aderir ao RuralGuard?</h2>
                    <p className="text-gray-400">Benefícios reais para sua família e seu negócio.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="text-center p-6 bg-background rounded-xl border border-white/5 hover:border-primary/30 transition-all hover:-translate-y-1">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surfaceHighlight mb-6 text-primary">
                                <benefit.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                            <p className="text-sm text-gray-400">
                                {benefit.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Benefits;
