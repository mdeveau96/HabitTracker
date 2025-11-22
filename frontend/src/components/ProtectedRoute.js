import React from "react";
import { useAuth } from "../hooks/useAuth";

// TODO: Implement ProtectedRoute component
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  // TODO: Show loading spinner while checking authentication
  // if (loading) {
  //   return (
  //     <div className="loading-container">
  //       <div className="spinner">Loading...</div>
  //     </div>
  //   );
  // }

  // TODO: Redirect to login if not authenticated
  // if (!isAuthenticated) {
  //   return <Navigate to="/login" replace />;
  // }

  return children;
}

export default ProtectedRoute;

// IMPLEMENTATION TASKS:
// 1. Import Navigate from react-router-dom
// 2. Implement loading spinner component
// 3. Add animation for smooth transitions
// 4. Consider adding role-based access control
// 5. Add error boundary for protected routes
// 6. Implement breadcrumb navigation
