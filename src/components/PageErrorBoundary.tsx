import { Component } from 'react';
import type { ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { failed: boolean };

export default class PageErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <section className="page-message" role="alert">
          <h1>This page couldn’t load.</h1>
          <p>Check your connection, then reload to try again.</p>
          <a className="text-link" href={window.location.href}>
            Reload page
          </a>
        </section>
      );
    }

    return this.props.children;
  }
}
