/**
 * IssueCard component displays a single issue as a draggable card.
 * Shows issue details, allows navigation to detail page, and supports undo for recent updates.
 */
import React from 'react';
import { useDraggable } from '@dnd-kit/core';

import { Issue } from '../types';
import { useNavigate } from 'react-router-dom';
import useAppStore from '../store/useAppStore';

type Props = {
  issue: Issue;
  canEdit: boolean;
};

const IssueCard: React.FC<Props> = ({ issue, canEdit }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: issue.id,
  });
  const navigate = useNavigate();

  const undoUpdate = useAppStore((s) => s.undoUpdate);
  const recentUpdates = useAppStore((s) => s.recentUpdates);
  const isRecentlyUpdated = !!recentUpdates[issue.id];

  const style: React.CSSProperties = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
        zIndex: 5,
        position: 'relative',
      }
    : {};
  
  const navigateToDetailPage = () => {
    navigate(`/issue/${issue.id}`);
  };

  return (
    <div
      ref={canEdit ? setNodeRef : undefined}
      style={style}
      {...(canEdit ? { ...listeners, ...attributes } : {})}
      className="issue-card"
    >
      <div className="issue-card-title">{issue.title}</div>
      <div className="issue-card-info">Assignee: {issue.assignee}</div>
      <div className="issue-card-info">Severity: {issue.severity}</div>
      <div className="issue-card-tags">{issue.tags.map(t => `#${t}`).join(', ')}</div>

        <div className="issue-card-actions">
          <button onClickCapture={(e) => {
            e.stopPropagation();
            navigateToDetailPage();
          }}
          onPointerDown={(e) => e.stopPropagation()} className="button view-button">
            View Details
          </button>
          {canEdit && isRecentlyUpdated && (
              <button
                className="button undo-button"
                onClickCapture={(e) => {
                  e.stopPropagation();
                  undoUpdate(issue.id);
                }}
                onPointerDown={(e) => e.stopPropagation()}
              >
                Undo
              </button>
          )}
        </div>
    </div>
  );
};

export default IssueCard;