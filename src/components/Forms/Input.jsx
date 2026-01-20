import React from 'react';

const Input = ({ label, type = "text", placeholder, ...props }) => {
    return (
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
            <input
                type={type}
                className="w-full px-4 py-2 bg-surfaceHighlight border border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-white placeholder-gray-500 transition-all outline-none"
                placeholder={placeholder}
                {...props}
            />
        </div>
    );
};

export default Input;
