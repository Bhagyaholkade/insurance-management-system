import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from '../components/ui/Icon';

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'customer',
    phone: '',
    agreeToTerms: false
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ strength: '', width: '0%' });
  const { register, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.role === 'customer') {
      navigate('/customer', { replace: true });
    }
  }, [user, navigate]);

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;

    if (strength === 0) return { strength: '', width: '0%' };
    if (strength === 1) return { strength: 'weak', width: '33%' };
    if (strength === 2) return { strength: 'medium', width: '66%' };
    return { strength: 'strong', width: '100%' };
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear errors/success when user starts typing
    if (error) setError('');
    if (success) setSuccess('');

    // Calculate password strength
    if (name === 'password') {
      setPasswordStrength(calculatePasswordStrength(value));
    }
  };

  const validateForm = () => {
    if (!formData.firstName.trim()) {
      setError("First name is required.");
      return false;
    }

    if (!formData.lastName.trim()) {
      setError("Last name is required.");
      return false;
    }

    if (!formData.email.trim()) {
      setError("Email address is required.");
      return false;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return false;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match.");
      return false;
    }

    if (!formData.agreeToTerms) {
      setError("You must agree to the terms and conditions.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Combine first and last name
      const fullName = `${formData.firstName} ${formData.lastName}`.trim();
      
      const result = await register(fullName, formData.email, formData.password);
      
      if (result.success) {
        setSuccess('Account created successfully! Redirecting to your dashboard...');
        // Redirect after a short delay
        setTimeout(() => {
          navigate('/customer');
        }, 2000);
      } else {
        // Make sure error is a string, not an object
        setError(result.error || 'Registration failed. Please try again.');
      }
    } catch (err) {
      // Ensure error is a string
      setError('An error occurred during registration. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: 'shield',
      title: 'Comprehensive Coverage',
      description: 'Access a wide range of insurance policies tailored to your needs'
    },
    {
      icon: 'barChart',
      title: 'Smart Management',
      description: 'Easily manage your policies and claims in one place'
    },
    {
      icon: 'clock',
      title: '24/7 Support',
      description: 'Get help whenever you need it with our virtual assistant'
    }
  ];

  // Helper function to get strength color class
  const getStrengthColor = (strength) => {
    switch (strength) {
      case 'weak': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'strong': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card" style={{ maxWidth: '1200px' }}>
        <div className="grid md:grid-cols-2">
          {/* Left Column - Registration Form */}
          <div>
            <div className="auth-header">
              <div className="auth-logo">
                <Icon name="shield" className="w-8 h-8" />
                <span className="text-2xl font-bold">InsurePro</span>
              </div>
              <h1 className="auth-title">Create your account</h1>
              <p className="auth-subtitle">Join thousands of satisfied customers</p>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {/* Error Message - Fixed: Ensure it's always a string */}
              {error && (
                <div className="error-message">
                  <Icon name="xCircle" className="w-4 h-4" />
                  <span>{error}</span> {/* Added span to ensure string rendering */}
                </div>
              )}

              {/* Success Message - Fixed: Ensure it's always a string */}
              {success && (
                <div className="success-message">
                  <Icon name="checkCircle" className="w-4 h-4" />
                  <span>{success}</span> {/* Added span to ensure string rendering */}
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label htmlFor="firstName" className="form-label">
                    First Name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="First name"
                    disabled={isLoading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName" className="form-label">
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Last name"
                    disabled={isLoading}
                  />
                </div>
              </div>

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
                <label htmlFor="phone" className="form-label">
                  Phone Number (Optional)
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter your phone number"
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
                  placeholder="Create a strong password"
                  disabled={isLoading}
                />
                {formData.password && (
                  <div className="password-strength">
                    <div className="strength-bar">
                      <div 
                        className={`strength-fill strength-${passwordStrength.strength}`}
                        style={{ width: passwordStrength.width }}
                      ></div>
                    </div>
                    <div className="strength-text">
                      Password strength: {passwordStrength.strength ? (
                        <span className={getStrengthColor(passwordStrength.strength)}>
                          {passwordStrength.strength}
                        </span>
                      ) : (
                        <span className="text-gray-600">none</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="form-input"
                  placeholder="Confirm your password"
                  disabled={isLoading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="userType" className="form-label">
                  Account Type
                </label>
                <select
                  id="userType"
                  name="userType"
                  value={formData.userType}
                  onChange={handleChange}
                  className="form-input"
                  disabled={isLoading}
                >
                  <option value="customer">Customer</option>
                  <option value="agent">Insurance Agent</option>
                </select>
              </div>

              <div className="form-group">
                <label className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 mt-1"
                    disabled={isLoading}
                  />
                  <span className="text-sm text-gray-600">
                    I agree to the{' '}
                    <a href="#" className="auth-link">Terms of Service</a>
                    {' '}and{' '}
                    <a href="#" className="auth-link">Privacy Policy</a>
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-auth"
              >
                {isLoading ? (
                  <>
                    <div className="loading-spinner"></div>
                    Creating account...
                  </>
                ) : (
                  <>
                    <Icon name="userCheck" className="w-5 h-5" />
                    Create your account
                  </>
                )}
              </button>
            </form>

            <div className="auth-footer">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="auth-link">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-100 p-8 hidden md:block">
            <div className="h-full flex flex-col justify-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Why join InsurePro?
              </h2>
              
              <div className="features-grid">
                {features.map((feature, index) => (
                  <div key={index} className="feature-card">
                    <div className="feature-icon">
                      <Icon name={feature.icon} className="w-6 h-6" />
                    </div>
                    <div className="feature-content">
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="trust-indicators">
                <div className="trust-item">
                  <span className="trust-value">50K+</span>
                  <span className="trust-label">Customers</span>
                </div>
                <div className="trust-item">
                  <span className="trust-value">99%</span>
                  <span className="trust-label">Satisfaction</span>
                </div>
                <div className="trust-item">
                  <span className="trust-value">24/7</span>
                  <span className="trust-label">Support</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-white rounded-lg border border-indigo-200">
                <div className="flex items-center space-x-3">
                  <Icon name="shield" className="w-8 h-8 text-indigo-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Secure & Trusted</p>
                    <p className="text-sm text-gray-600">Your data is protected with bank-level security</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPage;