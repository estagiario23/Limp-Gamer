
import React from 'react';
import { AppStatus, CleaningTask, Translations } from '../types';
import CleaningItem from './CleaningItem';
import CommandItem from './CommandItem';
import { CheckCircleIcon, CogIcon } from './icons/Icons';

interface CleanerCardProps {
    status: AppStatus;
    tasks: CleaningTask[];
    translations: Translations;
    onClean: () => void;
    onReset: () => void;
}

const CleanerCard: React.FC<CleanerCardProps> = ({ status, tasks, translations, onClean, onReset }) => {
    
    const renderContent = () => {
        switch (status) {
            case AppStatus.IDLE:
                return (
                    <>
                        <h2 className="text-xl font-bold text-blue-300 mb-4">{translations.tasksTitle}</h2>
                        <div className="space-y-3 mb-8">
                            {tasks.map(task => (
                                <CleaningItem key={task.id} label={translations.taskLabels[task.labelKey]} />
                            ))}
                        </div>
                        <button 
                            onClick={onClean}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-lg text-lg font-orbitron tracking-wider transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-600/40 hover:shadow-blue-500/60 focus:outline-none focus:ring-4 focus:ring-blue-400 focus:ring-opacity-50">
                            {translations.cleanButton}
                        </button>
                    </>
                );
            case AppStatus.CLEANING:
                return (
                    <div className="text-center py-8">
                        <CogIcon className="w-16 h-16 text-blue-400 mx-auto animate-spin-slow mb-4" />
                        <h2 className="font-orbitron text-2xl font-bold text-blue-300">{translations.cleaningTitle}</h2>
                        <p className="text-gray-400 mt-2">{translations.cleaningSubtitle}</p>
                    </div>
                );
            case AppStatus.DONE:
                return (
                     <div className="text-center">
                        <CheckCircleIcon className="w-16 h-16 text-green-400 mx-auto mb-4" />
                        <h2 className="font-orbitron text-2xl font-bold text-green-300">{translations.doneTitle}</h2>
                        <p className="text-gray-400 mt-2 mb-6">{translations.doneInstructions}</p>
                        <div className="space-y-3 text-left mb-8 bg-gray-950 p-4 rounded-lg border border-gray-700">
                           {tasks.map(task => (
                                <CommandItem key={task.id} command={task.command} translations={translations} />
                           ))}
                        </div>
                         <button 
                            onClick={onReset}
                            className="w-full bg-gray-600 hover:bg-gray-500 text-white font-bold py-3 px-4 rounded-lg text-lg font-orbitron tracking-wider transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-400 focus:ring-opacity-50">
                            {translations.resetButton}
                        </button>
                    </div>
                );
        }
    };

    return (
        <div className="bg-gray-800/50 backdrop-blur-sm border border-blue-500/30 rounded-2xl shadow-2xl shadow-blue-900/20 p-6 md:p-8">
            {renderContent()}
        </div>
    );
};

export default CleanerCard;
