import { Component, type ErrorInfo, type ReactNode } from 'react';
import './ErrorBoundary.css';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Surface the error for debugging; wire to an error-reporting service here.
    console.error('Uncaught error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary" role="alert">
          <div className="error-boundary__box">
            <p className="error-boundary__label">KYROD AUTO</p>
            <h1 className="error-boundary__title">Something went wrong</h1>
            <p className="error-boundary__body">
              We hit an unexpected error. Please try again — or call us at{' '}
              <a href="tel:+18769833640">(876) 983-3640</a>.
            </p>
            <button className="btn btn-primary" onClick={this.handleReload}>
              Back to Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
