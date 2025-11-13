
import React, { useState, useMemo } from 'react';
import { Language, translations } from './services/translations';
import LanguageSwitcher from './components/LanguageSwitcher';
import CleanerCard from './components/CleanerCard';
import { CleaningTask, AppStatus } from './types';
import { TASKS_TO_CLEAN } from './constants';

const App: React.FC = () => {
    const [language, setLanguage] = useState<Language>('pt');
    const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);

    const t = useMemo(() => translations[language], [language]);

    const handleClean = () => {
        setStatus(AppStatus.CLEANING);
        setTimeout(() => {
            setStatus(AppStatus.DONE);
        }, 3000);
    };

    const handleReset = () => {
        setStatus(AppStatus.IDLE);
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 selection:bg-blue-500 selection:text-white">
            <div className="absolute top-4 right-4">
                <LanguageSwitcher currentLang={language} setLang={setLanguage} />
            </div>
            
            <header className="text-center mb-8">
                <h1 className="font-orbitron text-4xl md:text-5xl font-bold tracking-widest text-blue-400">
                    {t.title}
                </h1>
                <p className="text-gray-400 mt-2">{t.subtitle}</p>
            </header>

            <main className="w-full max-w-2xl">
                <CleanerCard 
                    status={status}
                    tasks={TASKS_TO_CLEAN}
                    translations={t}
                    onClean={handleClean}
                    onReset={handleReset}
                />
            </main>

            <footer className="absolute bottom-4 text-gray-600 text-sm">
                {t.footer}
            </footer>
        </div>
    );
};

export default App;
