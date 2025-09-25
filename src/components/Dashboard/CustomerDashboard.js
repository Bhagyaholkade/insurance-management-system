import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DUMMY_CUSTOMER_DATA, DUMMY_POLICIES } from '../../data/dummyData';
import VirtualAssistant from './VirtualAssistant';
import './Dashboard.css';


const CustomerDashboard = () => {
  const { user } = useAuth();
  
  // Safe user data handling
  const userName = user?.name || 'Alice Johnson';
  const userId = user?.id || '1';
  
  const customerData = DUMMY_CUSTOMER_DATA[userId] || { policies: [], claims: [] };
  const totalPolicies = customerData.policies.length;
  const activeClaims = customerData.claims.filter(c => ['Pending', 'Processing'].includes(c.status)).length;
  const nextPremium = customerData.policies.reduce((sum, policy) => sum + policy.premium, 0);

  return (
    <div className="dashboard-container">
      <div className="space-y-8">
        {/* Welcome Section */}
        <section className="welcome-section animate-fade-in">
          <h1 className="welcome-title">Welcome back, {userName}! 👋</h1>
          <p className="welcome-subtitle">Here's your insurance overview for today</p>
        </section>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card policies animate-fade-in">
            <div className="stat-header">
              <span className="stat-title">Active Policies</span>
              <div className="stat-icon policies">
                <i className="fas fa-shield-alt"></i>
              </div>
            </div>
            <div className="stat-value">{totalPolicies}</div>
            <div className="stat-trend trend-positive">
              <span>↑ 12% from last month</span>
            </div>
          </div>

          <div className="stat-card claims animate-fade-in">
            <div className="stat-header">
              <span className="stat-title">Pending Claims</span>
              <div className="stat-icon claims">
                <i className="fas fa-file-alt"></i>
              </div>
            </div>
            <div className="stat-value">{activeClaims}</div>
            <div className="stat-trend trend-negative">
              <span>↓ 5% from last week</span>
            </div>
          </div>

          <div className="stat-card premium animate-fade-in">
            <div className="stat-header">
              <span className="stat-title">Monthly Premium</span>
              <div className="stat-icon premium">
                <i className="fas fa-dollar-sign"></i>
              </div>
            </div>
            <div className="stat-value">${nextPremium}</div>
            <div className="stat-trend trend-positive">
              <span>↑ 8% from last quarter</span>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="content-grid">
          {/* Left Column */}
          <div className="left-column">
            {/* Policy Recommendation */}
            <PolicyRecommendation userId={userId} />
            
            {/* Recent Policies */}
            <div className="policies-section animate-fade-in">
              <div className="section-header">
                <h3 className="section-title">My Policies</h3>
                <Link to="/policies" className="view-all-link">
                  View all <i className="fas fa-chevron-right"></i>
                </Link>
              </div>
              <div className="policies-list">
                {customerData.policies.slice(0, 3).map(policy => {
                  const policyDetails = DUMMY_POLICIES.find(p => p.id === policy.policyId);
                  return (
                    <div key={policy.policyId} className="policy-item">
                      <div className="policy-info">
                        <div className="policy-icon">
                          <i className="fas fa-shield-alt"></i>
                        </div>
                        <div className="policy-details">
                          <h4>{policyDetails?.name || 'Unknown Policy'}</h4>
                          <p>Due {policy.nextDueDate}</p>
                        </div>
                      </div>
                      <span className={`status-badge status-${policy.status.toLowerCase()}`}>
                        {policy.status}
                      </span>
                    </div>
                  );
                })}
                {customerData.policies.length === 0 && (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <i className="fas fa-shield-alt"></i>
                    </div>
                    <p>No policies yet</p>
                    <Link to="/find-policies" className="view-all-link">
                      Explore policies
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="right-column">
            {/* Quick Actions */}
            <div className="quick-actions animate-fade-in">
              <h3 className="section-title">Quick Actions</h3>
              <div className="actions-grid">
                <Link to="/find-policies" className="action-item">
                  <div className="action-icon">
                    <i className="fas fa-plus-circle"></i>
                  </div>
                  <div className="action-label">Buy Policy</div>
                </Link>
                <Link to="/file-claim" className="action-item">
                  <div className="action-icon">
                    <i className="fas fa-file-medical"></i>
                  </div>
                  <div className="action-label">File Claim</div>
                </Link>
                <Link to="/support" className="action-item">
                  <div className="action-icon">
                    <i className="fas fa-comment-dots"></i>
                  </div>
                  <div className="action-label">Get Help</div>
                </Link>
                <Link to="/analytics" className="action-item">
                  <div className="action-icon">
                    <i className="fas fa-chart-bar"></i>
                  </div>
                  <div className="action-label">Analytics</div>
                </Link>
              </div>
            </div>

            {/* Recent Claims */}
            <div className="claims-section animate-fade-in">
              <div className="section-header">
                <h3 className="section-title">Recent Claims</h3>
                <Link to="/claims" className="view-all-link">
                  View all <i className="fas fa-chevron-right"></i>
                </Link>
              </div>
              <div className="claims-list">
                {customerData.claims.slice(0, 3).map(claim => (
                  <div key={claim.claimId} className="claim-item">
                    <div className="claim-info">
                      <div className="claim-icon">
                        <i className="fas fa-file-alt"></i>
                      </div>
                      <div className="claim-details">
                        <h4>Claim #{claim.claimId}</h4>
                        <p>{claim.description}</p>
                      </div>
                    </div>
                    <span className={`status-badge status-${claim.status.toLowerCase()}`}>
                      {claim.status}
                    </span>
                  </div>
                ))}
                {customerData.claims.length === 0 && (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <i className="fas fa-file-alt"></i>
                    </div>
                    <p>No claims filed yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <VirtualAssistant />
      </div>
    </div>
  );
};

const PolicyRecommendation = ({ userId }) => {
  const customerData = DUMMY_CUSTOMER_DATA[userId] || { policies: [] };
  const purchasedCategories = customerData.policies.map(p => {
    const policy = DUMMY_POLICIES.find(dp => dp.id === p.policyId);
    return policy?.category;
  }).filter(Boolean);
  
  const recommendedPolicy = DUMMY_POLICIES.find(p => !purchasedCategories.includes(p.category));

  if (!recommendedPolicy) {
    return (
      <div className="recommendation-card animate-fade-in">
        <div className="recommendation-header">
          <div className="recommendation-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <h3 className="recommendation-title">You're All Set! 🎉</h3>
        </div>
        <p className="recommendation-text">
          You have comprehensive coverage across all major categories.
        </p>
        <div className="protection-status">
          <i className="fas fa-shield-alt"></i>
          <span>Fully protected</span>
        </div>
      </div>
    );
  }

  return (
    <div className="recommendation-card animate-fade-in">
      <div className="recommendation-header">
        <div className="recommendation-icon">
          <i className="fas fa-lightbulb"></i>
        </div>
        <h3 className="recommendation-title">Smart Recommendation</h3>
      </div>
      <p className="recommendation-text">
        Based on your profile, we recommend:
      </p>
      <div className="recommendation-content">
        <div className="policy-name">{recommendedPolicy.name}</div>
        <div className="policy-category">{recommendedPolicy.category} Insurance</div>
        <Link to="/find-policies" className="explore-btn">
          Explore <i className="fas fa-arrow-right"></i>
        </Link>
      </div>
    </div>
  );
};

export default CustomerDashboard;