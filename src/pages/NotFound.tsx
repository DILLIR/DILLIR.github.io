import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');

  return (
    <section className="not-found">
      <h1>Page not found</h1>
      <Link className="text-link" to="/">
        Back to About
      </Link>
    </section>
  );
}
