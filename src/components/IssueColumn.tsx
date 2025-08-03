import React from 'react';
import { Issue } from '../types';
import IssueCard from './IssueCard';
import { currentUser } from '../constants/currentUser';

type Props = {
  title: string;
  issues: Issue[];
};

const IssueColumn: React.FC<Props> = ({ title, issues }) => {
  const isAdmin = currentUser.role === 'admin';

  return (
    <div className="issue-column">
      <h2>{title}</h2>
      {issues.map((issue) => (
        <IssueCard key={issue.id} issue={issue} canEdit={isAdmin} />
      ))}
    </div>
  );
};

export default IssueColumn;