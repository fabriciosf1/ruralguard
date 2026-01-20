import React from 'react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { ChevronRight } from 'lucide-react';

const Hero = () => {
    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
            {/* Background with overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-background z-10" />
                {/* Placeholder for actual farm/security image */}
                <img
                    src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2832&auto=format&fit=crop"
                    alt="Rural Landscape Night"
                    className="w-full h-full object-cover opacity-40"
                />
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-flex items-center justify-center p-2 mb-8 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">
                        <span className="w-2 h-2 mr-2 bg-green-500 rounded-full animate-pulse"></span>
                        <span className="text-sm text-gray-300">Sistema de Segurança Rural Integrada</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
                        Segurança Inteligente para o <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-400">Campo e o Produtor</span>
                    </h1>

                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10">
                        Uma rede colaborativa conectando produtores rurais e forças de segurança em tempo real.
                        Proteção, monitoramento e resposta rápida para sua propriedade.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <a
                            href="#forms"
                            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-green-800 transition-all shadow-lg shadow-green-900/30 group"
                        >
                            Fazer Cadastro
                            <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#problem"
                            className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-base font-medium rounded-lg text-gray-300 hover:bg-white/5 hover:text-white transition-all"
                        >
                            Conhecer o Sistema
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Decorative elements */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10" />
        </div>
    );
};

export default Hero;
