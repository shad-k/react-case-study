import { Link } from 'react-router-dom';
import useAppStore from '../store/useAppStore';

export const Navigation = () => {
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);

  return (
    <nav>
      <Link to="/board" style={{ marginRight: '1rem' }}>Board</Link>
      <Link to="/settings">Settings</Link>
      <button
        className="button dark-mode-toggle"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      >
        {theme === 'dark' ? 'Light' : 'Dark'} Mode
      </button>
    </nav>
  )
};