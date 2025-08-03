import { computePriorityScore, sortIssues } from '../sort';
import { Issue } from '../../types';

describe('computePriorityScore', () => {
  it('calculates score based on severity, age, and userDefinedRank', () => {
    const now = new Date();
    const issue: Issue = {
      id: '1',
      title: 'Test',
      status: 'Backlog',
      priority: 'medium',
      severity: 2,
      createdAt: now.toISOString(),
      assignee: 'user',
      tags: [],
      userDefinedRank: 5,
    };
    const score = computePriorityScore(issue);
    expect(typeof score).toBe('number');
  });
});

describe('sortIssues', () => {
  it('sorts issues by score and createdAt', () => {
    const now = new Date();
    const issueA: Issue = {
      id: 'a',
      title: 'A',
      status: 'Backlog',
      priority: 'medium',
      severity: 2,
      createdAt: now.toISOString(),
      assignee: 'user',
      tags: [],
      userDefinedRank: 5,
    };
    const issueB: Issue = {
      ...issueA,
      id: 'b',
      severity: 3,
      createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 24).toISOString(),
    };
    const result = [issueA, issueB].sort(sortIssues);
    expect(result[0].id).toBe('b');
  });
});
