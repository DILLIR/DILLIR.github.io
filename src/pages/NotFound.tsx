import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="not-found">
      <h1>Page not found</h1>
      <Link className="text-link" to="/">
        Back to About
      </Link>
    </section>
  );
}
