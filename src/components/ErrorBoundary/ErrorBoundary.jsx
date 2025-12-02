import { Component } from 'react';
import styles from './ErrorBoundary.module.css';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.errorContainer}>
          <div className={styles.errorContent}>
            <svg
              className={styles.errorIcon}
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
            >
              <circle cx="40" cy="40" r="40" fill="#FFE5E5" />
              <path
                d="M40 20C28.954 20 20 28.954 20 40s8.954 20 20 20 20-8.954 20-20-8.954-20-20-20zm2 30h-4v-4h4v4zm0-8h-4V28h4v14z"
                fill="#FF4500"
              />
            </svg>
            <h2 className={styles.errorTitle}>Oops! Something went wrong</h2>
            <p className={styles.errorMessage}>
              We encountered an unexpected error. Please try reloading the page.
            </p>
            <button className={styles.resetButton} onClick={this.handleReset}>
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
