import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import UnauthorizedPage from './pages/UnauthorizedPage';

// Dashboard Components
import CustomerDashboard from './components/Dashboard/CustomerDashboard';
import CustomerPolicies from './components/Dashboard/CustomerPolicies';
import AgentDashboard from './components/Dashboard/AgentDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';

import './styles/globals.css';

// Dynamic Dashboard Component
const DynamicDashboard = () => {
  const { user } = useAuth();
  
  switch (user?.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'agent':
      return <AgentDashboard />;
    case 'customer':
    default:
      return <CustomerDashboard />;
  }
};

// Dashboard wrapper component
const DashboardWrapper = ({ children }) => {
  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
};

function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          
          {/* Main Dashboard */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardWrapper>
                <DynamicDashboard />
              </DashboardWrapper>
            </ProtectedRoute>
          } />
          
          {/* Policies Page */}
          <Route path="/policies" element={
            <ProtectedRoute requiredRole="customer">
              <DashboardWrapper>
                <CustomerPolicies />
              </DashboardWrapper>
            </ProtectedRoute>
          } />
          
          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;