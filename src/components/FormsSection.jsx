import React, { useState } from 'react';
import { User, Tractor, Shield, AlertTriangle } from 'lucide-react';
import ProducerForm from './Forms/ProducerForm';
import FarmForm from './Forms/FarmForm';
import PoliceForm from './Forms/PoliceForm';
import OccurrenceForm from './Forms/OccurrenceForm';

const FormsSection = () => {
    const [activeTab, setActiveTab] = useState('producer');

    const tabs = [
        { id: 'producer', label: 'Sou Produtor', icon: User },
        { id: 'farm', label: 'Cadastrar Fazenda', icon: Tractor },
        { id: 'police', label: 'Autoridade Policial', icon: Shield },
        { id: 'occurrence', label: 'Registrar Ocorrência', icon: AlertTriangle, activeColor: 'text-red-500', activeBg: 'bg-red-500/10' },
    ];

    const renderForm = () => {
        switch (activeTab) {
            case 'producer': return <ProducerForm />;
            case 'farm': return <FarmForm />;
            case 'police': return <PoliceForm />;
            case 'occurrence': return <OccurrenceForm />;
            default: return <ProducerForm />;
        }
    };

    return (
        <section id="forms" className="py-24 bg-surfaceHighlight border-y border-white/5">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Faça Parte da Rede</h2>
                    <p className="text-gray-400">Cadastre-se, registre sua propriedade ou reporte uma ocorrência.</p>
                </div>

                <div className="bg-surface rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
                    {/* Tabs Header */}
                    <div className="flex overflow-x-auto border-b border-white/10 scrollbar-hide">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex-1 min-w-[120px] py-4 px-4 flex flex-col items-center justify-center space-y-2 transition-colors border-b-2 ${activeTab === tab.id
                                        ? `border-primary bg-white/5 ${tab.activeColor || 'text-primary'}`
                                        : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/5'
                                    }`}
                            >
                                <tab.icon className={`w-6 h-6 ${activeTab === tab.id ? (tab.activeColor || 'text-primary') : ''}`} />
                                <span className="text-sm font-medium whitespace-nowrap">{tab.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Form Content */}
                    <div className="p-6 md:p-8">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-white mb-1">
                                {tabs.find(t => t.id === activeTab)?.label}
                            </h3>
                            <p className="text-sm text-gray-500">Preencha os dados abaixo para prosseguir.</p>
                        </div>

                        {renderForm()}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FormsSection;
