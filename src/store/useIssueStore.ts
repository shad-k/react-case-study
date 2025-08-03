import { create } from 'zustand';
import { Issue } from '../types';
import { mockUpdateIssue } from '../utils/api';

type Filters = {
  assignee?: string;
  severity?: number;
};

type IssueUpdate = {
  previous: Issue;
  timeoutId: NodeJS.Timeout;
  timestamp?: number;
};

type IssueStore = {
  issues: Issue[];
  setIssues: (issues: Issue[]) => void;
  updateIssue: (id: string, updatedFields: Partial<Issue>) => void;
  moveIssue: (id: string, newStatus: Issue['status']) => void;
  undoUpdate: (id: string) => void;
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
  recentUpdates: Record<string, IssueUpdate>;
  updateError?: string | null;
};

export const useIssueStore = create<IssueStore>((set, get) => ({
  issues: [],
  setIssues: (issues) => {
    // This is required to persist status changes during the session
    // and to ensure that the status is not lost when updating issues.
    const currentIssues = get().issues;
    const updatedIssues = issues.map((issue) => {
      const existingIssue = currentIssues.find((i) => i.id === issue.id);
      if (existingIssue) {
        return { ...existingIssue, ...issue, status: existingIssue.status };
      }
      return issue;
    });

    set({ issues: updatedIssues })
  },

  updateIssue: async (id, updatedFields) => {
    const current = get().issues.find((i) => i.id === id);
    if (!current) return;
    const updated = { ...current, ...updatedFields };
    set((state) => ({
      issues: state.issues.map((i) => (i.id === id ? updated : i)),
    }));

    const timeoutId = setTimeout(() => {
      const updates = { ...get().recentUpdates };
      delete updates[id];
      set({ recentUpdates: updates });
    }, 5000);

    try {
      await mockUpdateIssue(id, updatedFields);
    } catch (error) {
      console.error("Failed to update issue:", error);
      set((state) => ({
        issues: state.issues.map((i) => (i.id === id ? current : i)),
      }));
      clearTimeout(timeoutId);
      set({ updateError: 'Failed to update issue. Please try again.' });
      setTimeout(() => {
        set({ updateError: null });
      }, 10000)
      return;
    }

    set((state) => ({
      recentUpdates: {
        ...state.recentUpdates,
        [id]: {
          previous: current,
          timeoutId,
          timestamp: Date.now(),
        },
      },
    }));
  },

  moveIssue: (id, newStatus) => {
    get().updateIssue(id, { status: newStatus });
  },

  undoUpdate: (id) => {
    const update = get().recentUpdates[id];
    if (!update) return;

    clearTimeout(update.timeoutId);

    set((state) => ({
      issues: state.issues.map((i) =>
        i.id === id ? update.previous : i
      ),
      recentUpdates: Object.fromEntries(
        Object.entries(state.recentUpdates).filter(([k]) => k !== id)
      ),
    }));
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

  recentUpdates: {},
}));
