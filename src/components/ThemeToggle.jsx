import { useTheme } from '../context/ThemeContext';
import { Icon } from './Icon';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Dark mode" aria-pressed={theme === 'dark'}>
    <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={19}/><span>Dark mode</span>
  </button>;
}
