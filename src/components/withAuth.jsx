import React from "react";

// Higher Order Component
function withAuth(WrappedComponent) {
  return function AuthComponent({ isAuthenticated, ...props }) {
    if (!isAuthenticated) {
      return (
        <div style={{ color: "red", textAlign: "center", marginTop: "20px" }}>
          <h2>🚫 Access Denied</h2>
          <p>You must be logged in to view this page.</p>
        </div>
      );
    }
    return <WrappedComponent {...props} />;
  };
}

export default withAuth;
