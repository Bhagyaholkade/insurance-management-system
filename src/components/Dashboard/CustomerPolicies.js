import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { DUMMY_CUSTOMER_DATA, DUMMY_POLICIES } from '../../data/dummyData';
import Icon from '../ui/Icon';

const CustomerPolicies = () => {
  const { user } = useAuth();
  const customerData = DUMMY_CUSTOMER_DATA[user.id] || { policies: [] };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">My Policies</h1>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700 font-medium">
          Purchase New Policy
        </button>
      </div>

      <div className="grid gap-6">
        {customerData.policies.map(policy => {
          const policyDetails = DUMMY_POLICIES.find(p => p.id === policy.policyId);
          
          return (
            <div key={policy.policyId} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-indigo-100 p-3 rounded-xl">
                    <Icon name="shield" className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{policyDetails?.name}</h3>
                    <p className="text-gray-600">{policyDetails?.category} Insurance</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(policy.status)}`}>
                  {policy.status}
                </span>
              </div>

              <div className="grid md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Premium</p>
                  <p className="font-semibold text-gray-900">${policy.premium}/month</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Coverage</p>
                  <p className="font-semibold text-gray-900">${policy.coverage.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Purchase Date</p>
                  <p className="font-semibold text-gray-900">{policy.purchaseDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Next Due</p>
                  <p className="font-semibold text-gray-900">{policy.nextDueDate}</p>
                </div>
              </div>

              <p className="text-gray-600 mb-4">{policyDetails?.description}</p>

              <div className="flex space-x-3">
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm font-medium">
                  View Details
                </button>
                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm font-medium">
                  File Claim
                </button>
                <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm font-medium">
                  Download Certificate
                </button>
              </div>
            </div>
          );
        })}

        {customerData.policies.length === 0 && (
          <div className="text-center py-12">
            <Icon name="shield" className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No policies yet</h3>
            <p className="text-gray-600 mb-6">Get started by exploring our insurance policies</p>
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 font-medium">
              Explore Policies
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerPolicies;