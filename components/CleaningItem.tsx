
import React from 'react';
import { CheckIcon } from './icons/Icons';

interface CleaningItemProps {
    label: string;
}

const CleaningItem: React.FC<CleaningItemProps> = ({ label }) => {
    return (
        <div className="flex items-center bg-gray-700/50 p-3 rounded-lg border border-transparent hover:border-blue-500/50 transition-colors duration-300">
            <div className="w-6 h-6 flex-shrink-0 bg-blue-500/20 text-blue-300 rounded-md flex items-center justify-center mr-4">
                <CheckIcon className="w-4 h-4" />
            </div>
            <span className="text-gray-300">{label}</span>
        </div>
    );
};

export default CleaningItem;
