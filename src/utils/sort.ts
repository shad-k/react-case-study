import { Issue } from "../types";

/**
 * Computes a numeric score for an issue based on severity, age, and user-defined rank.
 * Higher score means higher priority.
 * @param issue The issue to score
 * @returns Priority score
 */
export function computePriorityScore(issue: Issue): number {
  const daysSinceCreated = (Date.now() - new Date(issue.createdAt).getTime()) / (1000 * 60 * 60 * 24);
  return (
    (issue.severity ?? 0) * 10 +
    daysSinceCreated * -1 +
    (issue.userDefinedRank ?? 0)
  );
}

/**
 * Sort comparator for issues, using priority score and creation date.
 * @param a First issue
 * @param b Second issue
 * @returns Sorting order
 */
export function sortIssues(a: Issue, b: Issue): number {
  const scoreA = computePriorityScore(a);
  const scoreB = computePriorityScore(b);

  if (scoreB !== scoreA) return scoreB - scoreA;
  return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
}