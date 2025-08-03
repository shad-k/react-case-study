import React from 'react';
import { useDroppable } from '@dnd-kit/core';

import { Issue } from '../types';
import IssueCard from './IssueCard';
import { currentUser } from '../constants/currentUser';

type Props = {
  title: string;
  issues: Issue[];
};

const IssueColumn: React.FC<Props> = ({ title, issues }) => {
  const isAdmin = currentUser.role === 'admin';
  const { setNodeRef } = useDroppable({ id: title });

  return (
    <div ref={setNodeRef} className="issue-column">
      <h2>{title}</h2>
      {issues.map((issue) => (
        <IssueCard key={issue.id} issue={issue} canEdit={isAdmin} />
      ))}
    </div>
  );
};

export default IssueColumn;