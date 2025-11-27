// src/components/layout/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, userRole, logout } = useAuth();

  return (
    <nav className="navbar">
      {/* ... (navbar h1) ... */}
      <div className="navbar-links">
        {isAuthenticated ? (
          <>
            <Link to="/classify">Classify</Link>
            
            {userRole === 'User' && (
              <>
                <Link to="/request-pickup">Request Pickup</Link>
                <Link to="/my-requests">My Requests</Link>
              </>
            )}
            
            {userRole === 'Admin' && <Link to="/dashboard/admin">Admin</Link>}
            
            {userRole === 'Collector' && (
              <>
                {/* --- NEW LINK FOR COLLECTOR --- */}
                <Link to="/collector/scan">Scan QR</Link>
                <Link to="/dashboard/collector">Dashboard</Link>
              </>
            )}
            
            {userRole === 'User' && (
              <Link to="/dashboard/user">Profile</Link>
            )}
            
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;