import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.log(error);
    console.log(errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container text-center py-5">

          <h1 className="text-danger">
            Something went wrong
          </h1>

          <p>
            Please refresh the page
          </p>

        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;