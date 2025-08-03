import React, { useMemo } from 'react';
import { DndContext, DragEndEvent } from '@dnd-kit/core';

import { useIssueStore } from '../store/useIssueStore';
import IssueColumn from './IssueColumn';
import { sortIssues } from '../utils/sort';
import usePollingForIssues from '../hooks/usePollForIssues';
import { IssueStatus } from '../types';

const Board: React.FC = () => {
  const issues = useIssueStore((s) => s.issues);
  const moveIssue = useIssueStore((s) => s.moveIssue);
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

const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!active || !over) return;

    const issueId = active.id.toString();
    const targetStatus = over.id.toString();

    const issue = issues.find((i) => i.id === issueId);
    if (!issue || issue.status === targetStatus) return;

    moveIssue(issueId, targetStatus as IssueStatus);
  };

  return (
    <div className="board-container">
      <h1 className="board-title">Issue Board</h1>
      <DndContext onDragEnd={handleDragEnd}>
        <div className="board-columns">
          <IssueColumn title="Backlog" issues={grouped['Backlog']} />
          <IssueColumn title="In Progress" issues={grouped['In Progress']} />
          <IssueColumn title="Done" issues={grouped['Done']} />
        </div>
      </DndContext>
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