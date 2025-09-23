import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from '../components/ui/Icon';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/customer';

  useEffect(() => {
    if (user) {
      const redirectPath = user.role === 'admin' ? '/admin' : 
                          user.role === 'agent' ? '/agent' : '/customer';
      navigate(redirectPath, { replace: true });
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await login(formData.email, formData.password);
      if (!result.success) {
        setError(result.error);
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const demoAccounts = [
    { 
      email: 'admin@insure.com', 
      password: 'admin', 
      role: 'Administrator',
      description: 'Full system access'
    },
    { 
      email: 'agent@insure.com', 
      password: 'agent', 
      role: 'Insurance Agent',
      description: 'Client and claims management'
    },
    { 
      email: 'customer1@insure.com', 
      password: 'customer', 
      role: 'Customer',
      description: 'Policy holder account'
    }
  ];

  const fillDemoAccount = (account) => {
    setFormData({
      email: account.email,
      password: account.password
    });
    setRememberMe(true);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo">
            <Icon name="shield" className="w-8 h-8" />
            <span className="text-2xl font-bold">InsurePro</span>
          </div>
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to your account to continue</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          {error && (
            <div className="error-message">
              <Icon name="xCircle" className="w-4 h-4" />
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="Enter your email address"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="Enter your password"
              disabled={isLoading}
            />
          </div>

          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                disabled={isLoading}
              />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            
            <Link to="/forgot-password" className="text-sm text-indigo-600 hover:text-indigo-500">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-auth"
          >
            {isLoading ? (
              <>
                <div className="loading-spinner"></div>
                Signing in...
              </>
            ) : (
              <>
                <Icon name="logIn" className="w-5 h-5" />
                Sign in to your account
              </>
            )}
          </button>
        </form>

        {/* Demo Accounts */}
        <div className="demo-accounts">
          <h3 className="demo-title">Demo Accounts (Click to fill)</h3>
          {demoAccounts.map((account, index) => (
            <div
              key={index}
              className="demo-account"
              onClick={() => fillDemoAccount(account)}
            >
              <div className="demo-info">
                <div className="demo-role">{account.role}</div>
                <div className="demo-email">{account.email}</div>
              </div>
              <Icon name="chevronDown" className="w-4 h-4 text-gray-400" />
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="auth-footer">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="auth-link">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;