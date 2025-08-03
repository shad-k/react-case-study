import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useIssueStore } from '../store/useIssueStore';
import { currentUser } from '../constants/currentUser';
import { Issue } from '../types';
import { mockFetchIssueById } from '../utils/api';

const IssueDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const issues = useIssueStore((s) => s.issues);
  const currentIssue = issues.find(issue => issue.id === id);
  const updateIssue = useIssueStore((s) => s.updateIssue);
  const addRecentIssue = useIssueStore((s) => s.addRecentIssue);
  const [issue, setIssue] = useState<Issue | null>(currentIssue ?? null);
  
  useEffect(() => {
    if(id && !currentIssue) {
      (async () => {
        const fetchedIssue: Issue = await (mockFetchIssueById(id) as Promise<Issue>);
        if (fetchedIssue) addRecentIssue(fetchedIssue.id);
        setIssue(fetchedIssue);
      })()
    } else if(issue) {
      addRecentIssue(issue.id);
    }
  }, [id, addRecentIssue, currentIssue, issue]);

  if(issue === null) {
    return (
      <div className="detail-container skeleton">
        <div className="title" />
        <div className="meta">
          {[...Array(7)].map((_, i) => (<div key={i} />))}
        </div>
        <div className="button" />
      </div>
    )
  }
  if (!issue) {
    return <div className="container">Issue not found.</div>;
  }

  const canEdit =
    currentUser.role === 'admin' && issue.status !== 'Done';

  const handleResolve = () => {
    updateIssue(issue.id, { status: 'Done' });
    navigate('/board');
  };

  return (
    <div className="detail-container">
      <h1 className="detail-title">{issue.title}</h1>

      <div className="detail-meta">
        <p><strong>Status:</strong> {issue.status}</p>
        <p><strong>Assignee:</strong> {issue.assignee}</p>
        <p><strong>Severity:</strong> {issue.severity}</p>
        <p><strong>Priority:</strong> {issue.priority}</p>
        <p><strong>User Rank:</strong> {issue.userDefinedRank ?? '-'}</p>
        <p><strong>Created At:</strong> {new Date(issue.createdAt).toLocaleString()}</p>
        <p><strong>Tags:</strong> {issue.tags.join(', ')}</p>
      </div>

      {canEdit && (
        <button className="button resolve-button" onClick={handleResolve}>
          Mark as Resolved
        </button>
      )}
    </div>
  );
};

export default IssueDetail;