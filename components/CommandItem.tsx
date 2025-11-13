
import React, { useState } from 'react';
import { ClipboardIcon, CheckIcon } from './icons/Icons';
import { Translations } from '../types';

interface CommandItemProps {
    command: string;
    translations: Translations;
}

const CommandItem: React.FC<CommandItemProps> = ({ command, translations }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(command);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="flex items-center justify-between bg-gray-800 p-3 rounded-lg">
            <code className="text-blue-300 text-sm md:text-base break-all mr-4">{command}</code>
            <button
                onClick={handleCopy}
                className={`flex-shrink-0 px-3 py-1.5 text-xs font-bold rounded-md transition-all duration-200 flex items-center space-x-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 ${
                    copied
                        ? 'bg-green-600 text-white focus:ring-green-500'
                        : 'bg-blue-600 hover:bg-blue-500 text-white focus:ring-blue-500'
                }`}
            >
                {copied ? <CheckIcon className="w-4 h-4" /> : <ClipboardIcon className="w-4 h-4" />}
                <span>{copied ? translations.copiedButton : translations.copyButton}</span>
            </button>
        </div>
    );
};

export default CommandItem;
