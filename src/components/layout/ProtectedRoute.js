// src/components/layout/ProtectedRoute.js
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, userRole, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    // Show a loading spinner or simple text while context is loading
    return <div>Loading...</div>;
  }

  // 1. Check if user is authenticated
  if (!isAuthenticated) {
    // Redirect them to the /login page, but save the location they were
    // trying to go to so we can send them there after they login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. Check if user has the required role
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    // User is logged in but doesn't have permission
    // Redirect to a "not authorized" page or back to user dashboard
    return <Navigate to="/dashboard/user" state={{ from: location }} replace />;
  }

  // 3. If authenticated and has role, render the component
  return children;
};

export default ProtectedRoute;