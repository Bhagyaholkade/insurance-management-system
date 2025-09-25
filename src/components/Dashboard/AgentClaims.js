import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { claims, users } from '../../data/dummyData';

const AgentClaims = () => {
  const { user } = useAuth();
  const agentClaims = claims.filter(claim => {
    const claimUser = users.find(u => u.id === claim.customerId);
    return claimUser && user.assignedCustomers?.includes(claimUser.id);
  });

  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Claims Management</h1>
      
      <div className="grid gap-6">
        {agentClaims.map(claim => {
          const claimUser = users.find(u => u.id === claim.customerId);
          
          return (
            <div key={claim.id} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Claim #{claim.id}</h3>
                  <p className="text-gray-600 mt-1">Customer: {claimUser?.name}</p>
                  <p className="text-gray-600">Policy: {claim.policyName}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Filed on: {claim.claimDate} • Amount: ${claim.amount.toLocaleString()}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(claim.status)}`}>
                  {claim.status}
                </span>
              </div>
              
              {claim.status === 'Pending' && (
                <div className="flex space-x-3">
                  <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                    Approve Claim
                  </button>
                  <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
                    Reject Claim
                  </button>
                  <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                    Request More Info
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AgentClaims;