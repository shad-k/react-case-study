import React, { useMemo } from 'react';
import { useIssueStore } from '../store/useIssueStore';
import { useNavigate } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const issues = useIssueStore((s) => s.issues);
  const recent = useIssueStore((s) => s.recentIssues);
  const navigate = useNavigate();

  const recentIssues = useMemo(() => recent
    .map((id) => issues.find((i) => i.id === id))
    .filter(Boolean), [issues, recent]);

  return (
    <div className="recent-sidebar">
      <h3>Recently Viewed</h3>
      {
        !recentIssues.length ? (
          <p>No recent issues</p>
        ) : (<ul>
          {recentIssues.map((issue) => (
            <li key={issue!.id}>
              <button
                onClick={() => navigate(`/issue/${issue!.id}`)}
                className="recent-link"
              >
                {issue!.title}
              </button>
            </li>
          ))}
        </ul>)
      }
    </div>
  );
};

export default Sidebar;