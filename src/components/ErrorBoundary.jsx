import { Component } from 'react';

export class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <main className="error-screen">
        <h1>Something went wrong</h1>
        <p>The profile couldn’t be displayed. Please try refreshing the page.</p>
        <button type="button" onClick={() => window.location.reload()}>Refresh page</button>
      </main>;
    }
    return this.props.children;
  }
}
