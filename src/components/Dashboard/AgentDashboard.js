import React from 'react';
import { useAuth } from '../../context/AuthContext';
import '../../styles/Dashboard.css';

const AgentDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-container">
      <div className="space-y-8">
        <section className="welcome-section animate-fade-in">
          <h1 className="welcome-title">Agent Dashboard 💼</h1>
          <p className="welcome-subtitle">Welcome back, {user?.name || 'Agent'}! Manage your clients and policies</p>
        </section>

        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <h2>Agent Dashboard</h2>
          <p>Agent-specific features coming soon...</p>
        </div>
      </div>
    </div>
  );
};

export default AgentDashboard;