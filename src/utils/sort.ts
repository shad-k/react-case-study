import { Issue } from "../types";

export function computePriorityScore(issue: Issue): number {
  const daysSinceCreated = (Date.now() - new Date(issue.createdAt).getTime()) / (1000 * 60 * 60 * 24);
  return (
    (issue.severity ?? 0) * 10 +
    daysSinceCreated * -1 +
    (issue.userDefinedRank ?? 0)
  );
}

export function sortIssues(a: Issue, b: Issue): number {
  const scoreA = computePriorityScore(a);
  const scoreB = computePriorityScore(b);

  if (scoreB !== scoreA) return scoreB - scoreA;
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
}