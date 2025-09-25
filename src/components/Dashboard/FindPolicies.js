import React from 'react';
import { DUMMY_POLICIES } from '../../data/dummyData';
import Icon from '../ui/Icon';

const FindPolicies = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Explore Our Policies</h1>
        <div className="flex space-x-4">
          <input 
            type="text" 
            placeholder="Search policies..." 
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="">All Categories</option>
            <option value="Health">Health</option>
            <option value="Auto">Auto</option>
            <option value="Home">Home</option>
            <option value="Travel">Travel</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DUMMY_POLICIES.map(policy => (
          <div key={policy.id} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
                {policy.category}
              </span>
              <Icon name="shield" className="w-8 h-8 text-indigo-600" />
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-2">{policy.name}</h3>
            <p className="text-gray-600 mb-4">{policy.description}</p>
            
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-sm text-gray-500">Monthly Premium</p>
                <p className="text-2xl font-bold text-gray-900">${policy.premium}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Coverage</p>
                <p className="text-lg font-semibold text-gray-900">${policy.coverage.toLocaleString()}</p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Key Features:</p>
              <div className="flex flex-wrap gap-2">
                {policy.features?.map((feature, index) => (
                  <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            <button className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
              Get This Policy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FindPolicies;