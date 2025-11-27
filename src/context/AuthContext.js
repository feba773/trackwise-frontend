// src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../services/api'; // loginUser is what we're changing

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [userRole, setUserRole] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedRole = localStorage.getItem('role');
    if (storedToken && storedRole) {
      setToken(storedToken);
      setUserRole(storedRole);
    }
    setLoading(false);
  }, []);

  // --- UPDATED handleLogin ---
  const handleLogin = async (email, password, expectedRole) => {
    try {
      // Pass all 3 arguments to the API service
      const response = await loginUser({ email, password, expectedRole });
      const { token, role } = response.data;

      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      setToken(token);
      setUserRole(role);

      redirectToDashboard(role);
    } catch (error) {
      console.error('Login failed:', error.response?.data?.message);
      // This will now show your new error message from the backend!
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  };
  // -------------------------

  const handleRegister = async (email, password, role) => {
    try {
      // Note: registration logic remains the same
      const response = await registerUser({ email, password, role });
      const { token } = response.data;
      
      const newRole = role || 'User'; // Get the role from registration
      localStorage.setItem('token', token);
      localStorage.setItem('role', newRole);
      setToken(token);
      setUserRole(newRole);

      redirectToDashboard(newRole);
    } catch (error) {
      console.error('Registration failed:', error.response.data.message);
      throw new Error(error.response.data.message || 'Registration failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setToken(null);
    setUserRole(null);
    navigate('/login');
  };

  const redirectToDashboard = (role) => {
    if (role === 'Admin') {
      navigate('/dashboard/admin');
    } else if (role === 'Collector') {
      navigate('/dashboard/collector');
    } else {
      navigate('/dashboard/user');
    }
  };

  const value = {
    token,
    userRole,
    isAuthenticated: !!token,
    loading,
    login: handleLogin, // This is now the updated function
    register: handleRegister,
    logout: handleLogout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};