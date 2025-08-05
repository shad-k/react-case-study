/**
 * Board component renders the main Kanban board UI, including columns for Backlog, In Progress, and Done.
 * Handles drag-and-drop, filtering, searching, and displays sync status.
 * Uses Zustand for state management and polling for live updates.
 */
import React, { useMemo } from 'react';
import { DndContext, DragEndEvent } from '@dnd-kit/core';

import IssueColumn from './IssueColumn';
import { sortIssues } from '../utils/sort';
import usePollingForIssues from '../hooks/usePollForIssues';
import { IssueStatus } from '../types';
import BoardControls from './BoardControls';
import Sidebar from './Sidebar';
import useAppStore from '../store/useAppStore';

const Board: React.FC = () => {
  const issues = useAppStore((s) => s.issues);
  const moveIssue = useAppStore((s) => s.moveIssue);
  const lastSync = useAppStore((s) => s.lastSync);
  const searchTerm = useAppStore((s) => s.searchTerm);
  const filters = useAppStore((s) => s.filters);
  const updateError = useAppStore((s) => s.updateError);
  
  const { isLoading } = usePollingForIssues();

  const grouped = useMemo(() => {
    const filteredIssues = issues
      .filter((i) => {
        const matchesSearch =
          i.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          i.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesAssignee =
          !filters.assignee || i.assignee === filters.assignee;

        const matchesSeverity =
          !filters.severity || i.severity === filters.severity;

        return matchesSearch && matchesAssignee && matchesSeverity;
      })
      .sort(sortIssues);

    const issueGroups = {
      Backlog: [] as typeof issues,
      'In Progress': [] as typeof issues,
      Done: [] as typeof issues,
    };

    filteredIssues.forEach((i) => {
      issueGroups[i.status].push(i);
    });
    return issueGroups;
  }
, [issues, searchTerm, filters]);

  /**
   * Handles drag-and-drop end event to move issues between columns.
   * @param event DragEndEvent from dnd-kit
   */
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
    <div className="board-layout">
      <div className="board-main">
        <h1 className="board-title">Issue Board</h1>
        <BoardControls />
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
      <Sidebar />
      {updateError && (
        <div className="toast-container">
          <div className="toast">{updateError}</div>
        </div>
      )}
    </div>
  );
};

export default Board;