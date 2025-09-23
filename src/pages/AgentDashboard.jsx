// File: src/pages/AgentDashboard.jsx
import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { PolicyContext } from '../context/PolicyContext';
import { ClaimContext } from '../context/ClaimContext';
import { Link } from 'react-router-dom';

const AgentDashboard = () => {
  const { user } = useContext(AuthContext);
  const { policies } = useContext(PolicyContext);
  const { claims, updateClaimStatus } = useContext(ClaimContext);

  // Simulated client data
  const clients = [
    { id: 'CUST001', name: 'John Doe', policies: ['POL001'], status: 'Active' },
    { id: 'CUST002', name: 'Jane Smith', policies: ['POL002'], status: 'Inactive' }
  ];

  const pendingClaims = claims.filter(c => c.status === 'Pending');

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">Agent Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Total Clients</h2>
          <p className="text-3xl text-indigo-600">{clients.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Active Policies</h2>
          <p className="text-3xl text-indigo-600">{policies.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Pending Claims</h2>
          <p className="text-3xl text-indigo-600">{pendingClaims.length}</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-indigo-600 mb-4">Client Management</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-3 px-4 text-left">Client ID</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Policies</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {clients.map(client => (
                <tr key={client.id} className="border-b">
                  <td className="py-3 px-4">{client.id}</td>
                  <td className="py-3 px-4">{client.name}</td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {client.policies.map(policyId => (
                        <span 
                          key={policyId} 
                          className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2 py-1 rounded"
                        >
                          {policyId}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      client.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {client.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <Link 
                      to={`/client/${client.id}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-indigo-600 mb-4">Pending Claims</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pendingClaims.map(claim => (
            <div key={claim.id} className="bg-white p-4 rounded-lg shadow-md">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-indigo-600">Claim #{claim.id}</h3>
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Pending</span>
              </div>
              <div className="mb-4">
                <p className="text-gray-600 mb-2">Policy ID: {claim.policyId}</p>
                <p className="text-gray-600 mb-2">Amount: ₹{claim.amount}</p>
                <p className="text-gray-600">Documents: {claim.documents.join(', ')}</p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => updateClaimStatus(claim.id, 'Approved')}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                >
                  Approve
                </button>
                <button
                  onClick={() => updateClaimStatus(claim.id, 'Rejected')}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AgentDashboard;  