import React from 'react';
import Input from './Input';
import { MapPin } from 'lucide-react';

const FarmForm = () => {
    return (
        <form className="space-y-4 animate-fade-in-up">
            <Input label="Nome da Fazenda" placeholder="Ex: Fazenda Santa Fé" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* This would ideally be a select/search in a real app */}
                <Input label="Produtor Responsável" placeholder="Buscar produtor..." />
                <Input label="Área Total (Hectares)" type="number" placeholder="0.00" />
            </div>

            <Input label="Tipo de Produção" placeholder="Ex: Soja, Gado, Milho..." />

            <h4 className="text-white font-medium mt-6 mb-2 border-b border-white/10 pb-2">Localização</h4>

            <Input label="Endereço da Fazenda" placeholder="Estrada, Km, etc." />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Cidade" placeholder="Cidade" />
                <Input label="Estado" placeholder="UF" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                    <Input label="Latitude" placeholder="-00.000000" />
                    <button type="button" className="absolute top-8 right-2 p-1 text-primary hover:text-white" title="Obter localização atual">
                        <MapPin size={20} />
                    </button>
                </div>
                <Input label="Longitude" placeholder="-00.000000" />
            </div>

            <button type="submit" className="w-full mt-6 bg-primary hover:bg-green-800 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-green-900/20">
                Cadastrar Fazenda
            </button>
        </form>
    );
};

export default FarmForm;
