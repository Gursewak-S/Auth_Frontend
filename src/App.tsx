import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getCurrentUser } from "./redux/slices/authSlice";
import { AppDispatch } from "./redux/store";
import "./App.css";

// Import Components
import Navbar from "./components/layout/Navbar";           // Navigation bar component
import Login from "./components/auth/Login";               // Login page component
import Register from "./components/auth/Register";         // Registration page component
import GoogleCallback from "./components/auth/GoogleCallback"; // Google OAuth callback component
import Dashboard from "./components/Dashboard";            // Dashboard page component
import PrivateRoute from "./components/routing/PrivateRoute";  // Protected route wrapper

/**
 * Main App Component
 * Following coding rules: camelCase, double quotes, semicolons, proper typing
 * 
 * This is the root component of our application that sets up:
 * 1. Authentication context - to manage user login state
 * 2. Routing - to navigate between different pages
 * 3. Layout - including the navigation bar and content area
 */
const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  
  // Load user data when the app starts
  useEffect(() => {
    dispatch(getCurrentUser());
  }, [dispatch]);
  
  return (
    <Router>
      <div className="App">
        {/* Navigation bar - shown on all pages */}
        <Navbar />
        
        {/* Main content container */}
        <div className="container">
          {/* Define all our routes (pages) */}
          <Routes>
            {/* Redirect the root URL to the login page */}
            <Route path="/" element={<Navigate to="/login" />} />
            
            {/* Public routes - accessible to anyone */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/auth/google/callback" element={<GoogleCallback />} />
            
            {/* Protected routes - require authentication */}
            <Route element={<PrivateRoute />}>
              {/* Dashboard is only accessible if logged in */}
              <Route path="/dashboard" element={<Dashboard />} />
              
              {/* Add more protected routes here if needed */}
            </Route>
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
