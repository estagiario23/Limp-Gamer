
import { CleaningTask } from './types';

export const TASKS_TO_CLEAN: CleaningTask[] = [
    {
        id: 'temp',
        labelKey: 'temp',
        command: 'del /q /f /s %TEMP%\\*'
    },
    {
        id: 'prefetch',
        labelKey: 'prefetch',
        command: 'del /q /f /s C:\\Windows\\Prefetch\\*'
    },
    {
        id: 'softwaredist',
        labelKey: 'softwaredist',
        command: 'del /q /f /s C:\\Windows\\SoftwareDistribution\\Download\\*'
    },
    {
        id: 'dns',
        labelKey: 'dns',
        command: 'ipconfig /flushdns'
    },
    {
        id: 'diskcleanup',
        labelKey: 'diskcleanup',
        command: 'cleanmgr /sagerun:1'
    }
];
