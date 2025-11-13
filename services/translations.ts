
import { Translations } from '../types';

export type Language = 'pt' | 'en';

export const translations: Record<Language, Translations> = {
    pt: {
        title: "Limpador Gamer",
        subtitle: "Otimize seu Windows 11 para a vitória.",
        tasksTitle: "Tarefas de Limpeza:",
        cleanButton: "Limpar Agora",
        cleaningTitle: "Otimizando Sistema...",
        cleaningSubtitle: "Removendo arquivos desnecessários para melhorar a performance.",
        doneTitle: "Limpeza Simulada Concluída!",
        doneSubtitle: "Seu sistema está pronto para a batalha.",
        doneInstructions: "Para concluir a limpeza, abra o PowerShell como Administrador e execute os seguintes comandos um por um:",
        copyButton: "Copiar",
        copiedButton: "Copiado!",
        resetButton: "Voltar",
        footer: "Criado para gamers, por gamers.",
        taskLabels: {
            temp: "Arquivos Temporários do Usuário",
            prefetch: "Arquivos de Prefetch do Sistema",
            softwaredist: "Cache de Atualizações do Windows",
            dns: "Cache de DNS",
            diskcleanup: "Limpeza de Disco Automatizada"
        }
    },
    en: {
        title: "Gamer Cleaner",
        subtitle: "Optimize your Windows 11 for victory.",
        tasksTitle: "Cleaning Tasks:",
        cleanButton: "Clean Now",
        cleaningTitle: "Optimizing System...",
        cleaningSubtitle: "Removing unnecessary files to improve performance.",
        doneTitle: "Simulated Cleaning Complete!",
        doneSubtitle: "Your system is ready for battle.",
        doneInstructions: "To complete the cleaning, open PowerShell as an Administrator and run the following commands one by one:",
        copyButton: "Copy",
        copiedButton: "Copied!",
        resetButton: "Go Back",
        footer: "Made for gamers, by gamers.",
        taskLabels: {
            temp: "User Temporary Files",
            prefetch: "System Prefetch Files",
            softwaredist: "Windows Update Cache",
            dns: "DNS Cache",
            diskcleanup: "Automated Disk Cleanup"
        }
    }
};
