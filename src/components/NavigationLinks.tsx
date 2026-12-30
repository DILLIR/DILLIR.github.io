import { m } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { navigation } from '../data/navigation';
import { preloadPage } from '../lib/pages';

type NavigationLinksProps = {
  variant: 'desktop' | 'mobile';
  onNavigate?: () => void;
};

export default function NavigationLinks({ variant, onNavigate }: NavigationLinksProps) {
  return navigation.map((item) => (
    <NavLink
      key={item.path}
      to={item.path}
      end={item.path === '/'}
      onClick={onNavigate}
      onPointerEnter={() => preloadPage(item.path)}
      onFocus={() => preloadPage(item.path)}
      className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
    >
      {({ isActive }) => (
        <>
          {item.label}
          {isActive ? (
            <m.span
              className="nav-underline"
              layoutId={`${variant}-active-page`}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            />
          ) : null}
        </>
      )}
    </NavLink>
  ));
}
