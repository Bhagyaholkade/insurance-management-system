import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Icon from '../ui/Icon';
import NotificationBell from '../ui/NotificationBell';

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const userName = typeof user?.name === 'string' ? user.name : '';
  const userInitial = userName.charAt(0) || '?';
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

  const Sidebar = () => (
    <aside
      className={`sidebar-gradient text-white w-64 space-y-6 py-7 px-2 fixed inset-y-0 left-0 transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } md:relative md:translate-x-0 transition duration-300 ease-in-out z-30 shadow-2xl`}
    >
      <Link to="/" className="text-white flex items-center space-x-2 px-4 mb-8">
        <Icon name="shield" className="w-8 h-8" />
        <span className="text-2xl font-bold">InsurePro</span>
      </Link>

      <nav className="space-y-2">
        {getSidebarLinks().map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className="flex items-center space-x-3 py-3 px-4 rounded-xl transition duration-200 hover:bg-white hover:bg-opacity-10 group"
          >
            <Icon
              name={link.icon}
              className="w-5 h-5 group-hover:scale-110 transition-transform"
            />
            <span className="font-medium">{link.name}</span>
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-6 w-full left-0 px-4">
        <button
          onClick={handleLogout}
          className="flex items-center w-full space-x-3 py-3 px-4 rounded-xl transition duration-200 hover:bg-white hover:bg-opacity-10 group"
        >
          <Icon name="logOut" className="w-5 h-5 group-hover:scale-110 transition-transform" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="flex justify-between items-center p-4">
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Icon name="menu" className="w-6 h-6 text-gray-600" />
            </button>

            <div className="flex items-center space-x-6 ml-auto">
              <NotificationBell />

              <div className="flex items-center space-x-3 bg-gray-50 rounded-2xl p-2">
                {/* Fallback gradient avatar if no user */}
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shadow-sm text-white font-semibold"
                  style={{ background: '#6366f1' }}
                >
                  {userInitial}
                </div>
                <div className="hidden sm:block">
                  <p className="font-semibold text-sm">{userName || 'Guest'}</p>
                  <p className="text-xs text-gray-500 capitalize">{userRole}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
