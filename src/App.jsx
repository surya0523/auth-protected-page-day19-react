import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import withAuth from "./components/withAuth";

const ProtectedDashboard = withAuth(Dashboard);

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="app">
      <h1>🔐 Auth Protected Page</h1>

      <div className="controls">
        <button onClick={() => setIsAuthenticated(true)}>Login</button>
        <button onClick={() => setIsAuthenticated(false)}>Logout</button>
      </div>

      <ProtectedDashboard isAuthenticated={isAuthenticated} />
    </div>
  );
}

export default App;
