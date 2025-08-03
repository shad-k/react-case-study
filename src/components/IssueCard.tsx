import React from 'react';
import { Issue } from '../types';
import { useIssueStore } from '../store/useIssueStore';

type Props = {
  issue: Issue;
  canEdit: boolean;
};

const IssueCard: React.FC<Props> = ({ issue, canEdit }) => {
  const moveIssue = useIssueStore((s) => s.moveIssue);

  return (
    <div className="issue-card">
      <div className="issue-card-title">{issue.title}</div>
      <div className="issue-card-info">Assignee: {issue.assignee}</div>
      <div className="issue-card-info">Severity: {issue.severity}</div>
      <div className="issue-card-tags">{issue.tags.join(', #')}</div>

      {canEdit && (
        <div className="issue-card-actions">
          {['Backlog', 'In Progress', 'Done']
            .filter((s) => s !== issue.status)
            .map((status) => (
              <button
                key={status}
                onClick={() => moveIssue(issue.id, status as any)}
                className="button"
              >
                Move to {status}
              </button>
            ))}
        </div>
      )}
    </div>
  );
};

export default IssueCard;