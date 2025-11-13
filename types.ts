
export interface CleaningTask {
    id: string;
    labelKey: string;
    command: string;
}

export enum AppStatus {
    IDLE = 'IDLE',
    CLEANING = 'CLEANING',
    DONE = 'DONE',
}

export type Translations = {
    title: string;
    subtitle: string;
    tasksTitle: string;
    cleanButton: string;
    cleaningTitle: string;
    cleaningSubtitle: string;
    doneTitle: string;
    doneSubtitle: string;
    doneInstructions: string;
    copyButton: string;
    copiedButton: string;
    resetButton: string;
    footer: string;
    taskLabels: {
        [key: string]: string;
    };
};
