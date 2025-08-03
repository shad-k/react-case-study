import React, { useMemo } from 'react';
import { useIssueStore } from '../store/useIssueStore';
import IssueColumn from './IssueColumn';
import { sortIssues } from '../utils/sort';
import usePollingForIssues from '../hooks/usePollForIssues';

const Board: React.FC = () => {
  const issues = useIssueStore((s) => s.issues);
  const lastSync = useIssueStore((s) => s.lastSync);
  
  const { isLoading } = usePollingForIssues();

  const grouped = useMemo(() => {
    const issueGroups = {
    Backlog: [] as typeof issues,
    'In Progress': [] as typeof issues,
    Done: [] as typeof issues,
  };

  issues.sort(sortIssues).forEach((i) => {
    issueGroups[i.status].push(i);
  });
    return issueGroups;
  }
, [issues]);

  return (
    <div className="board-container">
      <h1 className="board-title">Issue Board</h1>
      <div className="board-columns">
      <IssueColumn title="Backlog" issues={grouped['Backlog']} />
      <IssueColumn title="In Progress" issues={grouped['In Progress']} />
      <IssueColumn title="Done" issues={grouped['Done']} />
      </div>
      <div className="sync-status">
        {isLoading ? (
          <span className="sync-loading">Fetching latest issues...</span>
        ) : (
          lastSync && (
            <span className="sync-time">
              Last synced at {lastSync.toLocaleTimeString()}
            </span>
          )
        )}
      </div>
    </div>
  );
};

export default Board;