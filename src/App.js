// src/App.js
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Layout & Protected Route
import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ClassifyPage from './pages/ClassifyPage';
import RequestPickupPage from './pages/RequestPickupPage'; // <-- IMPORT
import MyRequestsPage from './pages/MyRequestsPage';       // <-- IMPORT
import TrackPickupPage from './pages/TrackPickupPage'; 
// Dashboards
import UserDashboard from './components/dashboards/UserDashboard';
import CollectorDashboard from './components/dashboards/CollectorDashboard';
import AdminDashboard from './components/dashboards/AdminDashboard';
import ViewQRCodePage from './pages/ViewQRCodePage'; // <-- IMPORT
import ScanQRPage from './pages/ScanQRPage';       // <-- IMPORT

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* --- NEW ROUTES --- */}
        <Route 
          path="/request-pickup" 
          element={
            <ProtectedRoute allowedRoles={['User']}>
              <RequestPickupPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/my-requests" 
          element={
            <ProtectedRoute allowedRoles={['User']}>
              <MyRequestsPage />
            </ProtectedRoute>
          } 
        />
        {/* ------------------ */}

        <Route 
          path="/classify" 
          element={
            <ProtectedRoute allowedRoles={['User', 'Collector', 'Admin']}>
              <ClassifyPage />
            </ProtectedRoute>
          } 
        />
        
        {/* Dashboards */}
        <Route
          path="/dashboard/user"
          element={
            <ProtectedRoute allowedRoles={['User', 'Admin', 'Collector']}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/collector"
          element={
            <ProtectedRoute allowedRoles={['Collector', 'Admin']}>
              <CollectorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin"
          element={
            <ProtectedRoute allowedRoles={['Admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/track/:pickupId" 
          element={
            <ProtectedRoute allowedRoles={['User', 'Collector', 'Admin']}>
              <TrackPickupPage />
            </ProtectedRoute>
          } 
        />
        {/* --- NEW QR ROUTES --- */}
        <Route 
          path="/pickup/qr/:pickupId" 
          element={
            <ProtectedRoute allowedRoles={['User']}>
              <ViewQRCodePage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/collector/scan" 
          element={
            <ProtectedRoute allowedRoles={['Collector', 'Admin']}>
              <ScanQRPage />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;