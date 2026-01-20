import React from 'react';
import Input from './Input';

const PoliceForm = () => {
    return (
        <form className="space-y-4 animate-fade-in-up">
            <Input label="Nome Completo" placeholder="Seu nome completo" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Email Institucional" type="email" placeholder="nome@policia.gov.br" />
                <Input label="Telefone" placeholder="(00) 00000-0000" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Órgão / Batalhão" placeholder="Ex: PM - 12º Batalhão" />
                <Input label="Cargo / Função" placeholder="Ex: Capitão, Sargento..." />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Cidade de Atuação" placeholder="Cidade" />
                <Input label="Estado" placeholder="UF" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Senha" type="password" placeholder="********" />
                <Input label="Confirmar Senha" type="password" placeholder="********" />
            </div>

            <button type="submit" className="w-full mt-6 bg-secondary hover:bg-blue-900 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-blue-900/20">
                Cadastrar Autoridade
            </button>
        </form>
    );
};

export default PoliceForm;
