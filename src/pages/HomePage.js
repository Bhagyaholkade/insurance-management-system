import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Smart Insurance, Simplified</h1>
          <p>
            Find the perfect policy, manage your claims, and secure your future 
            with our intuitive platform.
          </p>
          <div className="cta-buttons">
            <Link to="/customer/policies" className="btn btn-primary">
              Explore Policies
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Access Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="section-title">
          <h2>Why Choose InsurePro?</h2>
          <p>
            We're revolutionizing the insurance experience with technology 
            and customer-centric solutions.
          </p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Comprehensive Coverage</h3>
            <p>Protect what matters most with our wide range of insurance policies tailored to your needs.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Smart Analytics</h3>
            <p>Get personalized insights and recommendations to make informed insurance decisions.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>24/7 Support</h3>
            <p>Our virtual assistant is always available to help you with any questions or claims.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Join thousands of satisfied customers today and secure your future with confidence.</p>
        <Link to="/register" className="btn cta-button">
          Create Your Account
        </Link>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 InsurePro. All rights reserved. Built with 💙 for a secure future.</p>
      </footer>
    </div>
  );
};

export default HomePage;