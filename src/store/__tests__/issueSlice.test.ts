import { createIssueSlice } from '../issueSlice';

describe('createIssueSlice', () => {
  let state: any;
  let api: any;
  beforeEach(() => {
    state = {
      issues: [
        { id: '1', title: 'A', status: 'Backlog', priority: 'low', severity: 1, createdAt: new Date().toISOString(), assignee: 'a', tags: [] },
      ],
      recentUpdates: {},
      set: jest.fn(),
      get: jest.fn(() => state),
    };
    api = {};
  });

  it('sets issues', () => {
    const slice = createIssueSlice(state.set, state.get, api);
    slice.setIssues([{ id: '2', title: 'B', status: 'Backlog', priority: 'low', severity: 1, createdAt: new Date().toISOString(), assignee: 'b', tags: [] }]);
    expect(state.set).toHaveBeenCalled();
  });
});
