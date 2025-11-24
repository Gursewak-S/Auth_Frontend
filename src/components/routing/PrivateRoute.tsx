import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { AppRootState } from "../../redux/store";

/**
 * PrivateRoute Component
 * Following coding rules: camelCase, double quotes, semicolons, proper typing
 * 
 * This component protects routes that should only be accessible to logged-in users.
 * It works with React Router v6 and uses the <Outlet> component to render child routes.
 * 
 * How it works:
 * 1. It checks if the user is authenticated using Redux store
 * 2. If the user is still being checked (loading), it shows a loading message
 * 3. If the user is authenticated, it shows the protected route content
 * 4. If the user is NOT authenticated, it redirects to the login page
 */
const PrivateRoute: React.FC = () => {
  // Get authentication status from Redux store with proper typing
  const { isAuthenticated, loading } = useSelector((state: AppRootState) => state.auth);

  // If we're still checking authentication status, show loading
  if (loading) {
    return <div>Loading...</div>;
  }

  // If authenticated, render the child routes (Outlet)
  // Otherwise, redirect to login page
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
