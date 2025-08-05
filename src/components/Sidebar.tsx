/**
 * Sidebar component displays a list of recently viewed issues for quick navigation.
 */
import React, { useMemo } from 'react';
import useAppStore from '../store/useAppStore';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const issues = useAppStore((s) => s.issues);
  const recent = useAppStore((s) => s.recentIssues);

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
              <Link
                to={`/issue/${issue!.id}`}
                className="recent-link"
              >
                {issue!.title}
              </Link>
            </li>
          ))}
        </ul>)
      }
    </div>
  );
};

export default Sidebar;