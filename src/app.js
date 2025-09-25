import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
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
import CustomerClaims from './components/Dashboard/CustomerClaims';
import FindPolicies from './components/Dashboard/FindPolicies';
import AgentDashboard from './components/Dashboard/AgentDashboard';
import AgentClaims from './components/Dashboard/AgentClaims';
import AgentClients from './components/Dashboard/AgentClients';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import UserManagement from './components/Dashboard/UserManagement';
import PolicyManagement from './components/Dashboard/PolicyManagement';

// Import styles
import './styles/globals.css';

function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          
          {/* Customer Routes */}
          <Route path="/customer" element={
            <ProtectedRoute roles={['customer']}>
              <DashboardLayout>
                <CustomerDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/customer/find-policies" element={
  <ProtectedRoute roles={['customer']}>
    <DashboardLayout>
      <FindPolicies />
    </DashboardLayout>
  </ProtectedRoute>
} />

<Route path="/login" element={<LoginPage />} />
          
          <Route path="/customer/claims" element={
            <ProtectedRoute roles={['customer']}>
              <DashboardLayout>
                <CustomerClaims />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/customer/find-policies" element={
            <ProtectedRoute roles={['customer']}>
              <DashboardLayout>
                <FindPolicies />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Agent Routes */}
          <Route path="/agent" element={
            <ProtectedRoute roles={['agent']}>
              <DashboardLayout>
                <AgentDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/agent/claims" element={
            <ProtectedRoute roles={['agent']}>
              <DashboardLayout>
                <AgentClaims />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/agent/clients" element={
            <ProtectedRoute roles={['agent']}>
              <DashboardLayout>
                <AgentClients />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute roles={['admin']}>
              <DashboardLayout>
                <AdminDashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/admin/users" element={
            <ProtectedRoute roles={['admin']}>
              <DashboardLayout>
                <UserManagement />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/admin/policies" element={
            <ProtectedRoute roles={['admin']}>
              <DashboardLayout>
                <PolicyManagement />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          // Add this import
import FindPolicies from './components/dashboard/FindPolicies';

// Add this route to your Routes component
<Route path="/customer/find-policies" element={
  <ProtectedRoute roles={['customer']}>
    <DashboardLayout>
      <FindPolicies />
    </DashboardLayout>
  </ProtectedRoute>
} />

          {/* Fallback Routes */}
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/dashboard" element={<Navigate to="/customer" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;