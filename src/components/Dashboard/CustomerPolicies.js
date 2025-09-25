import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DUMMY_POLICIES } from '../../data/dummyData';

const CustomerPolicies = () => {
  const { user } = useAuth();

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Available Policies</h1>
        <p className="text-gray-600">Browse and purchase insurance policies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DUMMY_POLICIES.map(policy => (
          <div key={policy.id} className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl">🛡️</span>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {policy.category}
              </span>
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{policy.name}</h3>
            <p className="text-gray-600 mb-4">{policy.description}</p>
            
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold text-gray-900">${policy.premium}</span>
              <span className="text-sm text-gray-500">per year</span>
            </div>
            
            <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
              Purchase Policy
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link 
          to="/dashboard" 
          className="text-indigo-600 hover:text-indigo-700 font-medium"
        >
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default CustomerPolicies;