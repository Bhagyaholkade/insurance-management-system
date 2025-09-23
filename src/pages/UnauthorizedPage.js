import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from '../components/ui/Icon';

const UnauthorizedPage = () => {
  const { user, logout } = useAuth();

  const handleGoBack = () => {
    window.history.back();
  };

  const getRedirectPath = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'admin': return '/admin';
      case 'agent': return '/agent';
      case 'customer': return '/customer';
      default: return '/';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full text-center">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 p-4 rounded-2xl">
            <Icon name="xCircle" className="w-16 h-16 text-red-500" />
          </div>
        </div>

        {/* Content */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Access Denied
        </h1>
        
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          {user ? (
            <>
              Sorry, <span className="font-semibold text-indigo-600">{user.name}</span>! You don't have permission to access this page with your current role ({user.role}).
            </>
          ) : (
            "You need to be logged in to access this page. Please sign in to continue."
          )}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {user ? (
            <>
              <Link
                to={getRedirectPath()}
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
              >
                Go to My Dashboard
              </Link>
              <button
                onClick={logout}
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/"
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Go Home
              </Link>
            </>
          )}
        </div>

        {/* Additional Help */}
        <div className="mt-8 p-6 bg-gray-50 rounded-2xl border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-2">Need help?</h3>
          <p className="text-sm text-gray-600 mb-4">
            If you believe this is an error, please contact our support team.
          </p>
          <div className="flex justify-center space-x-4">
            <a href="mailto:support@insurepro.com" className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
              Contact Support
            </a>
            <a href="tel:+1-800-INS-PRO" className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
              Call Help Desk
            </a>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="mt-8">
          <p className="text-sm text-gray-500 mb-3">Quick navigation:</p>
          <div className="flex justify-center space-x-4">
            <Link to="/" className="text-indigo-600 hover:text-indigo-700 text-sm">
              Home
            </Link>
            <Link to="/customer/find-policies" className="text-indigo-600 hover:text-indigo-700 text-sm">
              Policies
            </Link>
            <Link to="/login" className="text-indigo-600 hover:text-indigo-700 text-sm">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedPage;