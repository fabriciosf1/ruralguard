import React from 'react';
import Input from './Input';
import { MapPin } from 'lucide-react';

const OccurrenceForm = () => {
    return (
        <form className="space-y-4 animate-fade-in-up">
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg mb-6">
                <h4 className="text-red-400 font-bold flex items-center mb-2">
                    ATENÇÃO
                </h4>
                <p className="text-sm text-red-300">
                    Em caso de emergência imediata, ligue sempre para 190 antes de registrar no sistema.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Tipo de Ocorrência</label>
                    <select className="w-full px-4 py-2 bg-surfaceHighlight border border-white/10 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white outline-none">
                        <option>Roubo de Maquinário</option>
                        <option>Invasão de Propriedade</option>
                        <option>Vandalismo</option>
                        <option>Incêndio Criminoso</option>
                        <option>Outros</option>
                    </select>
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-400 mb-1">Nível de Gravidade</label>
                    <select className="w-full px-4 py-2 bg-surfaceHighlight border border-white/10 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white outline-none">
                        <option>Baixo</option>
                        <option>Médio</option>
                        <option className="text-red-500 font-bold">Alto</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Produtor Responsável" placeholder="Nome do produtor" />
                <Input label="Fazenda Afetada" placeholder="Nome da fazenda" />
            </div>

            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-400 mb-1">Descrição Detalhada</label>
                <textarea
                    className="w-full px-4 py-2 bg-surfaceHighlight border border-white/10 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-white placeholder-gray-500 transition-all outline-none h-32 resize-none"
                    placeholder="Descreva o que aconteceu, suspeitos, veículos envolvidos..."
                ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Data do Ocorrido" type="date" />
                <Input label="Hora Aproximada" type="time" />
            </div>

            <h4 className="text-white font-medium mt-4 mb-2 border-b border-white/10 pb-2">Localização da Ocorrência</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                    <Input label="Latitude" placeholder="-00.000000" />
                    <button type="button" className="absolute top-8 right-2 p-1 text-primary hover:text-white" title="Obter localização atual">
                        <MapPin size={20} />
                    </button>
                </div>
                <Input label="Longitude" placeholder="-00.000000" />
            </div>

            <div className="flex items-center space-x-2 mt-4">
                <input type="checkbox" id="public" className="rounded border-gray-600 text-red-500 focus:ring-red-500 bg-surfaceHighlight" defaultChecked />
                <label htmlFor="public" className="text-sm text-gray-400">
                    Alertar vizinhos (Tornar visível para outros produtores)
                </label>
            </div>

            <button type="submit" className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-red-900/20">
                REGISTRAR OCORRÊNCIA
            </button>
        </form>
    );
};

export default OccurrenceForm;
