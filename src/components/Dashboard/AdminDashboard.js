import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { users, policies, claims } from '../../data/dummyData';

const AdminDashboard = () => {
  const { user } = useAuth();
  
  // Admin statistics data
  const adminStats = {
    totalUsers: users.length,
    totalPolicies: policies.length,
    pendingClaims: claims.filter(claim => claim.status === 'Pending').length,
    totalRevenue: policies.reduce((sum, policy) => sum + policy.premium, 0) * 12,
    activeUsers: users.filter(u => u.role === 'customer').length,
    agentsCount: users.filter(u => u.role === 'agent').length
  };

  // Recent activities
  const recentUsers = users.slice(0, 5);
  const recentClaims = claims.slice(0, 5);

  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role) => {
    switch(role) {
      case 'admin': return 'bg-red-100 text-red-800';
      case 'agent': return 'bg-blue-100 text-blue-800';
      case 'customer': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* Admin Header */}
        <section className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white shadow-xl">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard 👑</h1>
          <p className="text-xl opacity-90">Welcome back, {user?.name || 'Admin'}! Manage your insurance platform</p>
        </section>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-500">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Total Users</span>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">👥</div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{adminStats.totalUsers}</div>
            <div className="text-sm text-green-600 font-medium mt-2">↑ 15% this month</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-500">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Active Policies</span>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">🛡️</div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{adminStats.totalPolicies}</div>
            <div className="text-sm text-green-600 font-medium mt-2">↑ 8% this quarter</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-yellow-500">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Pending Claims</span>
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">📄</div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{adminStats.pendingClaims}</div>
            <div className="text-sm text-red-600 font-medium mt-2">↓ 12% from last month</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-purple-500">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Annual Revenue</span>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">💰</div>
            </div>
            <div className="text-3xl font-bold text-gray-900">${adminStats.totalRevenue.toLocaleString()}</div>
            <div className="text-sm text-green-600 font-medium mt-2">↑ 22% this year</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Users Table */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Recent Users</h3>
              <Link to="/admin/users" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                View All
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="pb-3 text-left text-sm font-semibold text-gray-600">User</th>
                    <th className="pb-3 text-left text-sm font-semibold text-gray-600">Role</th>
                    <th className="pb-3 text-left text-sm font-semibold text-gray-600">Status</th>
                    <th className="pb-3 text-left text-sm font-semibold text-gray-600">Join Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map(user => (
                    <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                            {user.name?.charAt(0) || 'U'}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                      <td className="py-4 text-gray-500">{user.joinDate || 'Jan 15, 2024'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h3>
            <div className="space-y-4">
              <Link to="/admin/users" className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">👥</div>
                <div>
                  <div className="font-semibold text-gray-900">Manage Users</div>
                  <div className="text-sm text-gray-600">View and manage all users</div>
                </div>
              </Link>

              <Link to="/admin/policies" className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600">🛡️</div>
                <div>
                  <div className="font-semibold text-gray-900">Policy Management</div>
                  <div className="text-sm text-gray-600">Manage insurance policies</div>
                </div>
              </Link>

              <Link to="/admin/claims" className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600">📄</div>
                <div>
                  <div className="font-semibold text-gray-900">Claims Review</div>
                  <div className="text-sm text-gray-600">Process insurance claims</div>
                </div>
              </Link>

              <Link to="/admin/reports" className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">📊</div>
                <div>
                  <div className="font-semibold text-gray-900">Reports & Analytics</div>
                  <div className="text-sm text-gray-600">View platform analytics</div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Claims Table */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Recent Claims</h3>
            <Link to="/admin/claims" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="pb-3 text-left text-sm font-semibold text-gray-600">Claim ID</th>
                  <th className="pb-3 text-left text-sm font-semibold text-gray-600">User</th>
                  <th className="pb-3 text-left text-sm font-semibold text-gray-600">Amount</th>
                  <th className="pb-3 text-left text-sm font-semibold text-gray-600">Status</th>
                  <th className="pb-3 text-left text-sm font-semibold text-gray-600">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentClaims.map(claim => {
                  const claimUser = users.find(u => u.id === claim.customerId);
                  return (
                    <tr key={claim.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 font-semibold text-gray-900">#{claim.id}</td>
                      <td className="py-4">{claimUser?.name || 'Unknown User'}</td>
                      <td className="py-4 font-semibold text-gray-900">${claim.amount.toLocaleString()}</td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                          {claim.status}
                        </span>
                      </td>
                      <td className="py-4 text-gray-500">{claim.claimDate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;