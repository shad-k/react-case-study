import { create } from 'zustand';
import { Issue } from '../types';
import { mockFetchIssues, mockUpdateIssue } from '../utils/api';

type Filters = {
  assignee?: string;
  severity?: number;
};

type IssueUpdate = {
  id: string;
  previous: Issue;
  timeoutId: NodeJS.Timeout;
};

type IssueStore = {
  issues: Issue[];
  setIssues: (issues: Issue[]) => void;
  updateIssue: (id: string, updatedFields: Partial<Issue>) => void;
  moveIssue: (id: string, newStatus: Issue['status']) => void;
  undoUpdate: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filters: Filters;
  setFilters: (filters: Filters) => void;
  recentIssues: string[];
  addRecentIssue: (id: string) => void;
  lastSync: Date | null;
  setLastSync: (date: Date) => void;
  pollingInterval: number;
  setPollingInterval: (ms: number) => void;
  lastUpdate?: IssueUpdate;
};

export const useIssueStore = create<IssueStore>((set, get) => ({
  issues: [],
  setIssues: (issues) => set({ issues }),

  updateIssue: async (id, updatedFields) => {
    const current = get().issues.find((i) => i.id === id);
    if (!current) return;

    const updated = { ...current, ...updatedFields };
    set((state) => ({
      issues: state.issues.map((i) => (i.id === id ? updated : i)),
    }));

    const timeoutId = setTimeout(() => {
      set({ lastUpdate: undefined }); // clear rollback after 5s
    }, 5000);

    try {
      await mockUpdateIssue(id, updatedFields);
    } catch (error) {
      console.error("Failed to update issue:", error);
      set((state) => ({
        issues: state.issues.map((i) => (i.id === id ? current : i)),
      }));
      clearTimeout(timeoutId);
      return;
    }

    set({ lastUpdate: { id, previous: current, timeoutId } });
  },

  moveIssue: (id, newStatus) => {
    get().updateIssue(id, { status: newStatus });
  },

  undoUpdate: () => {
    const update = get().lastUpdate;
    if (update) {
      clearTimeout(update.timeoutId);
      set((state) => ({
        issues: state.issues.map((i) =>
          i.id === update.id ? update.previous : i
        ),
        lastUpdate: undefined,
      }));
    }
  },

  searchTerm: '',
  setSearchTerm: (term) => set({ searchTerm: term }),

  filters: {},
  setFilters: (filters) => set({ filters }),

  recentIssues: JSON.parse(localStorage.getItem('recentIssues') || '[]'),
  addRecentIssue: (id) => {
    const existing = get().recentIssues.filter((i) => i !== id);
    const updated = [id, ...existing].slice(0, 5);
    localStorage.setItem('recentIssues', JSON.stringify(updated));
    set({ recentIssues: updated });
  },

  lastSync: null,
  setLastSync: (date) => set({ lastSync: date }),

  pollingInterval: parseInt(localStorage.getItem('pollingInterval') || '10000'),

  setPollingInterval: (ms: number) => {
    localStorage.setItem('pollingInterval', ms.toString());
    set({ pollingInterval: ms });
  },
}));
