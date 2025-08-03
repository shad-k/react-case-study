import { StateCreator } from 'zustand';
import { IssueSlice, SettingsSlice } from '../types';

export const createSettingsSlice: StateCreator<
  IssueSlice & SettingsSlice,
  [],
  [],
  SettingsSlice
> = (set) => ({
  pollingInterval: parseInt(localStorage.getItem('pollingInterval') || '10000'),
  setPollingInterval: (ms: number) => {
    localStorage.setItem('pollingInterval', ms.toString());
    set({ pollingInterval: ms });
  },
  theme: localStorage.getItem('theme') as SettingsSlice['theme'] || 'light',
  setTheme: (theme) => {
    localStorage.setItem('theme', theme);
    set({ theme });
  },
});
