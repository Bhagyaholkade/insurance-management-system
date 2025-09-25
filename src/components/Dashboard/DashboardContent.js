import React from 'react';
import { Link } from 'react-router-dom';

const DashboardContent = () => {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-3xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Alice Johnson!</h1>
        <p className="text-blue-100 text-lg">Here's your insurance overview for today</p>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Active Policies Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-semibold text-gray-700">ACTIVE POLICIES</h3>
            <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
              +12% from last month
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900">3 Policies</p>
          <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
          </div>
        </div>

        {/* Pending Claims Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-semibold text-gray-700">PENDING CLAIMS</h3>
            <span className="bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full">
              +5% from last week
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900">2 Claims</p>
          <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
            <div className="bg-red-500 h-2 rounded-full" style={{ width: '40%' }}></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Smart Recommendation */}
        <div className="lg:col-span-2 space-y-8">
          {/* Smart Recommendation Card */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Smart Recommendation</h3>
            <p className="text-gray-600 mb-4">Based on your profile, we recommend:</p>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <h4 className="font-semibold text-blue-800 mb-2">Life Insurance Upgrade</h4>
              <p className="text-blue-600 text-sm">
                Considering your recent family changes, upgrading your life insurance coverage 
                would provide better financial security for your loved ones.
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/customer/find-policies"
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="text-2xl font-bold mb-2">Buy Policy</div>
              <p className="text-green-100 text-sm">Explore our insurance plans</p>
            </Link>
            <Link
              to="/customer/claims"
              className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="text-2xl font-bold mb-2">File Claim</div>
              <p className="text-blue-100 text-sm">Submit a new insurance claim</p>
            </Link>
          </div>
        </div>

        {/* Notifications Sidebar */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Notifications</h3>
            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              Mark all as read
            </button>
          </div>
          
          <div className="space-y-4">
            {/* Notification Items */}
            <div className="border-l-4 border-yellow-500 pl-4 py-1">
              <p className="text-gray-800 font-medium">
                Your premium for SecureDrive Auto Plan is due on 2025-09-15.
              </p>
              <span className="text-gray-500 text-sm">1d ago</span>
            </div>
            
            <div className="border-l-4 border-green-500 pl-4 py-1">
              <p className="text-gray-800 font-medium">
                Your claim IP101 has been approved and payment processed.
              </p>
              <span className="text-gray-500 text-sm">3d ago</span>
            </div>
            
            <div className="border-l-4 border-purple-500 pl-4 py-1">
              <p className="text-gray-800 font-medium">
                Check out our new TravelSafe Voyager policy with 29% discount.
              </p>
              <span className="text-gray-500 text-sm">7d ago</span>
            </div>
            
            <div className="border-l-4 border-red-500 pl-4 py-1">
              <p className="text-gray-800 font-medium">
                Policy renewal reminder: HomeGuard Plus expires in 30 days.
              </p>
              <span className="text-gray-500 text-sm">2w ago</span>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Premium Card */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-indigo-100">MONTHLY PREMIUM</h3>
            <p className="text-3xl font-bold mt-1">$120</p>
            <span className="text-green-300 text-sm font-medium">+5% from last month</span>
          </div>
          <div className="text-right">
            <p className="text-indigo-100">Next payment</p>
            <p className="text-xl font-semibold">Sep 15, 2025</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;