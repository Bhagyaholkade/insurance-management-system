import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Icon from '../ui/Icon';

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const userName = typeof user?.name === 'string' ? user.name : 'Guest';
  const userInitial = userName.charAt(0).toUpperCase() || 'G';
  const userRole = user?.role || 'guest';

  const getSidebarLinks = () => {
    const baseLinks = {
      admin: [
        { name: 'Dashboard', icon: 'home', path: '/admin' },
        { name: 'Users', icon: 'users', path: '/admin/users' },
        { name: 'Policies', icon: 'fileText', path: '/admin/policies' },
        { name: 'Analytics', icon: 'barChart', path: '/admin/analytics' },
        { name: 'Settings', icon: 'settings', path: '/admin/settings' },
      ],
      agent: [
        { name: 'Dashboard', icon: 'home', path: '/agent' },
        { name: 'My Clients', icon: 'users', path: '/agent/clients' },
        { name: 'Claims', icon: 'fileText', path: '/agent/claims' },
        { name: 'Analytics', icon: 'barChart', path: '/agent/analytics' },
      ],
      customer: [
        { name: 'Dashboard', icon: 'home', path: '/customer' },
        { name: 'My Policies', icon: 'fileText', path: '/customer/policies' },
        { name: 'My Claims', icon: 'fileText', path: '/customer/claims' },
        { name: 'Find Policies', icon: 'shield', path: '/customer/find-policies' },
      ]
    };
    return baseLinks[userRole] || [];
  };

  // FIXED: Better active link detection
  const isActiveLink = (path) => {
    if (path === '/customer' || path === '/agent' || path === '/admin') {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  // FIXED: Get current page title properly
  const getCurrentPageTitle = () => {
    const currentLink = getSidebarLinks().find(link => 
      location.pathname === link.path || location.pathname.startsWith(link.path + '/')
    );
    return currentLink?.name || 'Dashboard';
  };

  const Sidebar = () => (
    <aside
      className={`sidebar-gradient text-white w-64 space-y-2 py-6 fixed inset-y-0 left-0 transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } md:relative md:translate-x-0 transition-all duration-300 ease-in-out z-30 shadow-2xl border-r-0 md:border-r border-white/10 overflow-y-auto`}
    >
      {/* Logo Section */}
      <div className="px-4 mb-6">
        <Link to="/" className="flex items-center space-x-3 group p-2">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shadow-lg">
            <Icon name="shield" className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-white">InsurePro</span>
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="space-y-1 px-2">
        {getSidebarLinks().map((link) => {
          const isActive = isActiveLink(link.path);
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center space-x-3 py-3 px-4 rounded-lg transition-all duration-200 group relative ${
                isActive 
                  ? 'bg-white/20 shadow-lg border-l-4 border-white' 
                  : 'hover:bg-white/10 border-l-4 border-transparent'
              }`}
            >
              <Icon
                name={link.icon}
                className={`w-5 h-5 transition-transform duration-200 ${
                  isActive ? 'scale-110 text-white' : 'group-hover:scale-110 text-white/80'
                }`}
              />
              <span className={`font-medium text-sm whitespace-nowrap ${
                isActive ? 'text-white' : 'text-white/90'
              }`}>
                {link.name}
              </span>
              
              {/* Active indicator dot */}
              {isActive && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="absolute bottom-4 w-full left-0 px-4 mt-6">
        <div className="border-t border-white/20 pt-4">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 w-full py-3 px-4 rounded-lg transition-all duration-200 hover:bg-red-500/20 group"
          >
            <Icon name="logOut" className="w-5 h-5 text-white/80" />
            <span className="font-medium text-sm text-white/90">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex">
      <Sidebar />

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white/90 backdrop-blur-md border-b border-gray-200/50 shadow-sm sticky top-0 z-10">
          <div className="flex items-center justify-between p-4 min-h-[70px]">
            <div className="flex items-center space-x-4">
              <button
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <Icon name="menu" className="w-6 h-6 text-gray-700" />
              </button>
              
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {getCurrentPageTitle()} {/* FIXED: Now shows correct page title */}
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Welcome back, {userName}
                </p>
              </div>
            </div>

            {/* User Info */}
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="font-semibold text-gray-900">{userName}</p>
                <p className="text-sm text-gray-600 capitalize">{userRole}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                {userInitial}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-6 overflow-auto bg-transparent">
          <div className="max-w-7xl mx-auto w-full">
            {/* Welcome Banner - Only show if on Dashboard */}
            {location.pathname === '/customer' && (
              <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-6 md:p-8 text-white shadow-lg mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">
                      Welcome back, {userName}! 👋
                    </h2>
                    <p className="text-blue-100 text-lg">
                      Here's your insurance overview for today
                    </p>
                  </div>
                  <div className="hidden md:block">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                      <Icon name="shield" className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Children Content */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-white/50 p-4 md:p-6">
              {children}
            </div>
          </div>
        </main>
      </div>

      <style jsx>{`
        .sidebar-gradient {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .sidebar-gradient::-webkit-scrollbar {
          width: 4px;
        }
        
        .sidebar-gradient::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
        }
        
        .sidebar-gradient::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
};

export default DashboardLayout;