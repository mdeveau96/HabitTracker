import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./hooks/useAuth";
import { Toaster } from "react-hot-toast";

// Import pages (TODO: Create these components)
// import Login from './pages/Login';
// import Register from './pages/Register';
// import Dashboard from './pages/Dashboard';
// import HabitDetail from './pages/HabitDetail';
// import Challenges from './pages/Challenges';
// import ChallengeDetail from './pages/ChallengeDetail';

// Import components (TODO: Create these components)
// import Header from './components/Header';
// import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          {/* TODO: Implement Header component */}
          {/* <Header /> */}

          <main className="main-content">
            <Routes>
              {/* Public routes */}
              {/* <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} /> */}

              {/* Protected routes */}
              {/* <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/habits/:id" 
                element={
                  <ProtectedRoute>
                    <HabitDetail />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/challenges" 
                element={
                  <ProtectedRoute>
                    <Challenges />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/challenges/:id" 
                element={
                  <ProtectedRoute>
                    <ChallengeDetail />
                  </ProtectedRoute>
                } 
              /> */}

              {/* Default redirect */}
              <Route path="/" element={<Navigate to="/dashboard" />} />
            </Routes>
          </main>

          {/* Toast notifications */}
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

// IMPLEMENTATION TASKS:
// 1. Install React dependencies: `npm install`
// 2. Create all the commented-out page and component files
// 3. Implement routing logic with authentication checks
// 4. Add global CSS styles and responsive design
// 5. Set up error boundaries for better error handling
// 6. Add loading states and skeleton screens
// 7. Implement dark/light theme switching
// 8. Add accessibility features (ARIA labels, keyboard navigation)
