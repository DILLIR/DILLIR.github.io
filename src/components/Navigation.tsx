import { useTheme } from '../hooks/useTheme';
import MobileNavigation from './MobileNavigation';
import NavigationLinks from './NavigationLinks';
import ThemeButton from './ThemeButton';

export default function Navigation() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <MobileNavigation key={pathname} theme={theme} onTheme={toggleTheme} />
      <header className="desktop-navigation">
        <nav aria-label="Main navigation">
          <NavigationLinks variant="desktop" />
        </nav>
        <ThemeButton theme={theme} onToggle={toggleTheme} />
      </header>
    </>
  );
}
import { useLocation } from 'react-router-dom';
