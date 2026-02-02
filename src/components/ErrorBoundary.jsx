import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    this.setState({ error, info });
    // eslint-disable-next-line no-console
    console.error('Uncaught exception in component tree:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 32, fontFamily: 'Manrope, system-ui, sans-serif' }}>
          <h1 style={{ color: '#e11d48' }}>Something went wrong</h1>
          <p style={{ color: '#94a3b8' }}>{this.state.error?.toString()}</p>
          <pre style={{ whiteSpace: 'pre-wrap', color: '#cbd5e1' }}>{this.state.info?.componentStack}</pre>
          <button onClick={() => window.location.reload()} style={{ marginTop: 16, padding: '8px 12px', background: '#0ea5a4', color: 'white', borderRadius: 6 }}>Reload</button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
