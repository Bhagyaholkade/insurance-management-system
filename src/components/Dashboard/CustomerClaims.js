import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { DUMMY_CUSTOMER_DATA, claims } from '../../data/dummyData';
import Icon from '../ui/Icon';

const CustomerClaims = () => {
  const { user } = useAuth();
  const customerData = DUMMY_CUSTOMER_DATA[user.id] || { claims: [] };

  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">My Claims</h1>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-medium">
          File New Claim
        </button>
      </div>

      <div className="grid gap-6">
        {customerData.claims.map(claim => (
          <div key={claim.claimId} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Claim #{claim.claimId}</h3>
                <p className="text-gray-600 mt-1">{claim.description}</p>
                <p className="text-sm text-gray-500 mt-2">
                  Filed on: {claim.claimDate} • Amount: ${claim.amount.toLocaleString()}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(claim.status)}`}>
                {claim.status}
              </span>
            </div>
            
            <div className="flex space-x-4">
              <button className="text-indigo-600 hover:text-indigo-700 font-medium">
                View Details
              </button>
              <button className="text-gray-600 hover:text-gray-700 font-medium">
                Download Documents
              </button>
            </div>
          </div>
        ))}

        {customerData.claims.length === 0 && (
          <div className="text-center py-12">
            <Icon name="fileText" className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Claims Filed</h3>
            <p className="text-gray-600 mb-6">You haven't filed any claims yet.</p>
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-medium">
              File Your First Claim
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerClaims;