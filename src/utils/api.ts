export const mockFetchIssues = () => {
    return new Promise(resolve => {
        setTimeout(() => {
            import('../data/issues.json').then(module => resolve(module.default));
        }, 500);
    });
};

export const mockUpdateIssue = (issueId: string, updates: any) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.9) {
                resolve({id: issueId, ...updates});
            } else {
                reject(new Error('Failed to update issue'));
            }
        }, 500);
    });
};

/**
 * Simulates fetching a single issue by ID from the server
 * @param issueId The ID of the issue to fetch
 * @returns Promise resolving to the issue
 */
export const mockFetchIssueById = (issueId: string) => {
    return new Promise(resolve => {
        setTimeout(() => {
            import('../data/issues.json').then(module => {
                const issue = module.default.find((i: any) => i.id === issueId);
                resolve(issue);
            });
        }, 500);
    });
};