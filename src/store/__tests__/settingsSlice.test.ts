import { createSettingsSlice } from '../settingsSlice';

describe('createSettingsSlice', () => {
  let set: jest.Mock;
  let get: jest.Mock;
  let api: any;
  beforeEach(() => {
    set = jest.fn();
    get = jest.fn();
    api = {};
    localStorage.clear();
  });

  it('sets polling interval', () => {
    const slice = createSettingsSlice(set, get, api);
    slice.setPollingInterval(5000);
    expect(set).toHaveBeenCalledWith({ pollingInterval: 5000 });
    expect(localStorage.getItem('pollingInterval')).toBe('5000');
  });

  it('sets theme', () => {
    const slice = createSettingsSlice(set, get, api);
    slice.setTheme('dark');
    expect(set).toHaveBeenCalledWith({ theme: 'dark' });
    expect(localStorage.getItem('theme')).toBe('dark');
  });
});
