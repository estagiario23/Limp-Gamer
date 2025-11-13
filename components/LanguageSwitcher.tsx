
import React from 'react';
import { Language } from '../services/translations';

interface LanguageSwitcherProps {
    currentLang: Language;
    setLang: (lang: Language) => void;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ currentLang, setLang }) => {
    const languages: { key: Language; label: string }[] = [
        { key: 'pt', label: 'PT-BR' },
        { key: 'en', label: 'EN-US' },
    ];

    return (
        <div className="flex space-x-2 bg-gray-800 border border-blue-500/50 rounded-lg p-1">
            {languages.map(({ key, label }) => (
                <button
                    key={key}
                    onClick={() => setLang(key)}
                    className={`px-3 py-1 text-sm font-bold rounded-md transition-all duration-300 ${
                        currentLang === key
                            ? 'bg-blue-500 text-white shadow-md shadow-blue-500/30'
                            : 'bg-transparent text-gray-400 hover:bg-gray-700'
                    }`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
};

export default LanguageSwitcher;
