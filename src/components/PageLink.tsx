import { Link } from 'react-router-dom';
import type { LinkProps } from 'react-router-dom';
import { preloadPage } from '../lib/pages';

export default function PageLink({ to, onPointerEnter, onFocus, ...props }: LinkProps) {
  function preload() {
    if (typeof to === 'string') preloadPage(to);
  }

  return (
    <Link
      {...props}
      to={to}
      onPointerEnter={(event) => {
        preload();
        onPointerEnter?.(event);
      }}
      onFocus={(event) => {
        preload();
        onFocus?.(event);
      }}
    />
  );
}
