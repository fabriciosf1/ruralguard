import React from 'react';
import Input from './Input';

const ProducerForm = () => {
    return (
        <form className="space-y-4 animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Nome Completo" placeholder="Seu nome completo" />
                <Input label="CPF" placeholder="000.000.000-00" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Email" type="email" placeholder="seu@email.com" />
                <Input label="Telefone" placeholder="(00) 00000-0000" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Senha" type="password" placeholder="********" />
                <Input label="Confirmar Senha" type="password" placeholder="********" />
            </div>

            <Input label="Endereço Completo" placeholder="Rua, Número, Bairro" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Cidade" placeholder="Cidade" />
                <Input label="Estado" placeholder="UF" />
            </div>

            <div className="flex items-center space-x-2 mt-4">
                <input type="checkbox" id="terms" className="rounded border-gray-600 text-primary focus:ring-primary bg-surfaceHighlight" />
                <label htmlFor="terms" className="text-sm text-gray-400">
                    Li e aceito os <a href="#" className="text-primary hover:underline">Termos de Uso</a> e Política de Privacidade.
                </label>
            </div>

            <button type="submit" className="w-full mt-6 bg-primary hover:bg-green-800 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-green-900/20">
                Cadastrar Produtor
            </button>
        </form>
    );
};

export default ProducerForm;
