/**
 * BoardControls component provides search and filter controls for the board.
 * Allows filtering by assignee and severity, and resetting filters.
 */
import React from 'react';
import { useMemo } from 'react';
import useAppStore from '../store/useAppStore';

const BoardControls: React.FC = () => {
  const searchTerm = useAppStore((s) => s.searchTerm);
  const setSearchTerm = useAppStore((s) => s.setSearchTerm);
  const filters = useAppStore((s) => s.filters);
  const setFilters = useAppStore((s) => s.setFilters);
  const issues = useAppStore((s) => s.issues);

  const [assignees, severities] = useMemo(
    () => {
      const assignees: Array<string> = [];
      const severities = new Set<number>();
      issues.forEach(({assignee, severity}) => {
        if (assignee && !assignees.includes(assignee)) {
          assignees.push(assignee);
        }
        if (severity) {
          severities.add(severity);
        }
      });
      return [assignees, Array.from(severities).sort((a, b) => a - b)];
    },
    [issues]
  );

  return (
    <div className="board-controls">
      <input
        type="text"
        placeholder="Search by title or tag..."
        className="input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        value={filters.assignee || ''}
        onChange={(e) =>
          setFilters({ ...filters, assignee: e.target.value || undefined })
        }
        className="input"
      >
        <option value="">All Assignees</option>
        {assignees.map((a) => (
          <option key={a} value={a}>
            {a}
          </option>
        ))}
      </select>

      <select
        value={filters.severity || ''}
        onChange={(e) =>
          setFilters({
            ...filters,
            severity: e.target.value ? Number(e.target.value) : undefined,
          })
        }
        className="input"
      >
        <option value="">All Severities</option>
        {severities.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <button
        className="button"
        onClick={() => {
          setSearchTerm('');
          setFilters({ assignee: undefined, severity: undefined });
        }}
      >
        Reset Filters
      </button>
    </div>
  );
};

export default BoardControls;