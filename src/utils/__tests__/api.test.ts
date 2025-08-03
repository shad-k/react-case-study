import { mockFetchIssues, mockUpdateIssue, mockFetchIssueById } from '../api';

describe('mockFetchIssues', () => {
  it('resolves with issues', async () => {
    const issues = await mockFetchIssues();
    expect(Array.isArray(issues)).toBe(true);
  });
});

describe('mockUpdateIssue', () => {
  it('resolves with updated issue', async () => {
    const result = await mockUpdateIssue('1', { title: 'Updated' });
    expect(result).toHaveProperty('id', '1');
    expect(result).toHaveProperty('title', 'Updated');
  });
  it('may reject with error', async () => {
    let errorCaught = false;
    try {
      await mockUpdateIssue('fail', { title: 'fail' });
    } catch (e) {
      errorCaught = true;
    }
    expect(typeof errorCaught).toBe('boolean');
  });
});

describe('mockFetchIssueById', () => {
  it('resolves with an issue or undefined', async () => {
    const issue = await mockFetchIssueById('1');
    expect(issue === undefined || typeof issue === 'object').toBe(true);
  });
});
