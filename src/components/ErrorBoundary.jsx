import { Component } from "react";

// Catches render-time crashes so a single broken page never takes down the
// whole app. Wrapped around each routed page individually.

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Page crashed:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="crash-panel">
          <h2>This page hit an error</h2>
          <p>
            The rest of the dashboard is unaffected. Reload this page or move
            to another section from the menu.
          </p>
          <code>{String(this.state.error.message || this.state.error)}</code>
          <div style={{ marginTop: 18 }}>
            <button
              className="btn btn-navy"
              onClick={() => this.setState({ error: null })}
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
