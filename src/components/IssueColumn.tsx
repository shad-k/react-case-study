/**
 * IssueColumn component renders a single column in the board (e.g., Backlog, In Progress, Done).
 * Supports drag-and-drop via dnd-kit and displays a list of IssueCards.
 */
import React, { useEffect, useState } from 'react';
import { useDroppable } from '@dnd-kit/core';

import { Issue } from '../types';
import IssueCard from './IssueCard';
import { currentUser } from '../constants/currentUser';
import useAppStore from '../store/useAppStore';

type Props = {
  title: string;
  issues: Issue[];
};

const PAGE_SIZE = 4;

const IssueColumn: React.FC<Props> = ({ title, issues }) => {
  const isAdmin = currentUser.role === 'admin';
  const { setNodeRef } = useDroppable({ id: title });
  const filters = useAppStore((s) => s.filters);

  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(issues.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const visibleIssues = issues.slice(start, start + PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }
, [filters]);

  return (
    <div ref={setNodeRef} className="issue-column">
      <h2>{title}</h2>
      {visibleIssues.map((issue) => (
        <IssueCard key={issue.id} issue={issue} canEdit={isAdmin} />
      ))}

      {totalPages > 1 && (
        <div className="pagination-controls">
          <button
            className="button"
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 1}
          >
            Prev
          </button>

          <span className="page-indicator">
            Page {page} of {totalPages}
          </span>

          <button
            className="button"
            onClick={() => setPage((p) => p + 1)}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default IssueColumn;