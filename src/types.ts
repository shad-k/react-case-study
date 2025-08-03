export type IssueStatus = 'Backlog' | 'In Progress' | 'Done';
export type IssuePriority = 'low' | 'medium' | 'high';

export type Issue = {
  id: string;
  title: string;
  status: IssueStatus;
  priority: IssuePriority;
  severity: number;
  createdAt: string;
  assignee: string;
  tags: string[];
  userDefinedRank?: number;
};

export type Filters = {
  assignee?: string;
  severity?: number;
};

export type IssueUpdate = {
  previous: Issue;
  timeoutId: NodeJS.Timeout;
  timestamp?: number;
};

export type IssueSlice = {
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
  recentUpdates: Record<string, IssueUpdate>;
  updateError?: string | null;
};

export type SettingsSlice = {
  pollingInterval: number;
  setPollingInterval: (ms: number) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
};