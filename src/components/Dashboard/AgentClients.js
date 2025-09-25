import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { users, DUMMY_CUSTOMER_DATA } from '../../data/dummyData';

const AgentClients = () => {
  const { user } = useAuth();
  const assignedClients = users.filter(u => user.assignedCustomers?.includes(u.id));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">My Clients</h1>
      
      <div className="grid gap-6">
        {assignedClients.map(client => {
          const clientData = DUMMY_CUSTOMER_DATA[client.id];
          
          return (
            <div key={client.id} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {client.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{client.name}</h3>
                    <p className="text-gray-600">{client.email}</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Active Client
                </span>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{clientData?.policies?.length || 0}</p>
                  <p className="text-sm text-gray-600">Policies</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{clientData?.claims?.length || 0}</p>
                  <p className="text-sm text-gray-600">Claims</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    ${clientData?.policies?.reduce((sum, policy) => sum + policy.premium, 0) || 0}
                  </p>
                  <p className="text-sm text-gray-600">Monthly Premium</p>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-4">
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                  View Profile
                </button>
                <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300">
                  Send Message
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AgentClients;